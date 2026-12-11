<#
.SYNOPSIS
    Reads and sets the Surface Type Cover keyboard backlight LEVEL.

.DESCRIPTION
    IMPORTANT -- what this can and cannot do. It sets the level the keyboard
    will use the next time it wakes. It does NOT switch the backlight on:
    illumination is gated by the cover's firmware on PHYSICAL input, and host
    writes do not count. Run this while the keys are dark and they stay dark;
    press any key afterwards and they light at the level you set.

    Simulating a keypress does not work, and both routes were measured, not
    assumed:
      * SendInput / keybd_event -- injected Shift taps while the keys were
        dark, alone and combined with a level write. Keys stayed dark. This
        injection enters the OS input stack, downstream of the firmware.
      * Writing the cover's keyboard LED output report (page 0x08 on the
        \kbd collection) would be a genuine host-to-device HID transfer, but
        opening that collection for write fails with ERROR_ACCESS_DENIED (5):
        Windows reserves system keyboard collections. Elevation is not
        expected to help, as the class driver holds them exclusively.
    What is left is a kernel/filter driver or blind-writing the cover's
    undocumented vendor collections -- neither worth the risk here.

    The cover exposes HID Consumer-page usage 0x007B (keyboard backlight level)
    as an 8-bit Output value with logical range 0..12, on a collection reachable
    as \\?\hid#target_kip&category_hid&col06...  A matching Feature report on the
    same usage reads the current level back.

    The script discovers that collection by usage rather than by hard-coded path,
    so it survives the cover being re-paired or re-enumerated.

    Values are written through HidP_SetUsageValue, so the level is placed at the
    descriptor-declared bit offset and clamped to the declared 0..12 range --
    no blind byte-poking at firmware.

    The descriptor advertises 0..12, but only 0, 3, 6 and 12 actually round-trip:
    every other value reads back as something unrelated. That maps to the four
    hardware states the cover really has, so -State is the reliable interface and
    -Level is kept for raw experimentation.

.PARAMETER State
    Off, Low, Medium or High. The four levels that round-trip cleanly.

.PARAMETER Level
    Raw level 0..12, or a signed step ("+3" / "-3"). Values outside {0,3,6,12}
    are accepted but the hardware will not hold them.

.EXAMPLE
    .\keyboard-backlight.ps1
    Prints the current state and level.

.EXAMPLE
    .\keyboard-backlight.ps1 -State High
    .\keyboard-backlight.ps1 -State Off
    .\keyboard-backlight.ps1 -Level 6

.NOTES
    Verified on a Surface Pro 9 (Windows 11) with the Type Cover attached.
    Established: the register accepts and reports {0,3,6,12}, it tracks the
    cover's own backlight key (observed cycling 12, 0, 3, 6), Low/Medium/High
    are three visibly distinct levels, and the level written IS honoured on the
    next wake.

    Established just as firmly: a write on its own never illuminates. An
    earlier self-test appeared to show otherwise, but it sequenced its steps
    with Read-Host, so every measured write was preceded by the operator
    pressing Enter on the cover -- which was itself the thing lighting the
    keys. Re-tested with no keypress at all, the keys stayed dark through
    High->Low and Low->High, then lit at High on the first key pressed.

    Note the ambient light sensor: in bright daylight the cover suppresses the
    backlight regardless of the level written, which makes testing there
    misleading.

    Why this route: Microsoft publishes no API for the Type Cover backlight.
    Ruled out first, all of which came back empty on this machine --
      * no WMI class for keyboard lighting in root/WMI or root/CIMV2
      * no HID LampArray / Dynamic Lighting device (usage page 0x59 absent
        system-wide, so Windows' own lighting stack cannot see the cover)
      * no Lighting registry state under HKLM or HKCU

    What does work is the cover's own HID collection, found by dumping every
    collection's report caps: TARGET_KIP col06, top-level Consumer/0x07, with
    output report 213 and feature report 214 both carrying usage 0x007B.
    Feature report 213 reads back as D5 00 03 06 0C -- the firmware enumerating
    its own supported levels, which is where the {0,3,6,12} set is confirmed.

    Idle behaviour: the cover's idle timer cuts illumination while LEAVING the
    level register at its last value, so the register never tells you whether
    the keys are actually lit -- only which level they will use when they next
    light. Nothing written from the host re-illuminates them.

    Known limit: the descriptor claims 0..12 but the firmware only holds
    0, 3, 6 and 12. Other values are accepted and then settle somewhere
    unrelated (7 -> 1, 4 -> 0). Treat {0,3,6,12} as the usable set; -State
    does this for you.

    Requires no elevation. Falls over if the cover is detached or folded back,
    since the collection disappears with it.
#>
[CmdletBinding(DefaultParameterSetName = 'Read')]
param(
    [Parameter(ParameterSetName = 'State', Position = 0)]
    [ValidateSet('Off', 'Low', 'Medium', 'High')]
    [string]$State,

    [Parameter(ParameterSetName = 'Level')]
    [string]$Level
)

# The only levels this cover holds. Anything else is silently mangled by firmware.
$StateLevels = [ordered]@{ Off = 0; Low = 3; Medium = 6; High = 12 }

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;

public static class KbdLight
{
    const int DIGCF_PRESENT = 0x02, DIGCF_DEVICEINTERFACE = 0x10;
    const uint GENERIC_READ = 0x80000000, GENERIC_WRITE = 0x40000000;
    const uint FILE_SHARE_READ = 1, FILE_SHARE_WRITE = 2, OPEN_EXISTING = 3;
    const int HIDP_STATUS_SUCCESS = 0x00110000;

    // The cover declares the backlight level on the Consumer page.
    const ushort PAGE_CONSUMER = 0x000C;
    const ushort USAGE_KBD_BACKLIGHT = 0x007B;

    [StructLayout(LayoutKind.Sequential)]
    struct SP_DEVICE_INTERFACE_DATA { public int cbSize; public Guid InterfaceClassGuid; public int Flags; public IntPtr Reserved; }
    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    struct SP_DEVICE_INTERFACE_DETAIL_DATA { public int cbSize; [MarshalAs(UnmanagedType.ByValTStr, SizeConst = 256)] public string DevicePath; }

    [StructLayout(LayoutKind.Sequential)]
    struct HIDP_CAPS
    {
        public ushort Usage, UsagePage;
        public ushort InputReportByteLength, OutputReportByteLength, FeatureReportByteLength;
        [MarshalAs(UnmanagedType.ByValArray, SizeConst = 17)] public ushort[] Reserved;
        public ushort NumberLinkCollectionNodes;
        public ushort NumberInputButtonCaps, NumberInputValueCaps, NumberInputDataIndices;
        public ushort NumberOutputButtonCaps, NumberOutputValueCaps, NumberOutputDataIndices;
        public ushort NumberFeatureButtonCaps, NumberFeatureValueCaps, NumberFeatureDataIndices;
    }

    [StructLayout(LayoutKind.Sequential)]
    struct HIDP_VALUE_CAPS
    {
        public ushort UsagePage; public byte ReportID;
        [MarshalAs(UnmanagedType.U1)] public bool IsAlias;
        public ushort BitField, LinkCollection, LinkUsage, LinkUsagePage;
        [MarshalAs(UnmanagedType.U1)] public bool IsRange;
        [MarshalAs(UnmanagedType.U1)] public bool IsStringRange;
        [MarshalAs(UnmanagedType.U1)] public bool IsDesignatorRange;
        [MarshalAs(UnmanagedType.U1)] public bool IsAbsolute;
        [MarshalAs(UnmanagedType.U1)] public bool HasNull;
        public byte Reserved;
        public ushort BitSize, ReportCount;
        [MarshalAs(UnmanagedType.ByValArray, SizeConst = 5)] public ushort[] Reserved2;
        public uint UnitsExp, Units;
        public int LogicalMin, LogicalMax, PhysicalMin, PhysicalMax;
        public ushort UsageMin, UsageMax;
        public ushort StringMin, StringMax, DesignatorMin, DesignatorMax, DataIndexMin, DataIndexMax;
    }

    enum RT { Input = 0, Output = 1, Feature = 2 }

    [DllImport("hid.dll")] static extern void HidD_GetHidGuid(out Guid g);
    [DllImport("hid.dll")] static extern bool HidD_GetPreparsedData(IntPtr h, out IntPtr pp);
    [DllImport("hid.dll")] static extern bool HidD_FreePreparsedData(IntPtr pp);
    [DllImport("hid.dll")] static extern int HidP_GetCaps(IntPtr pp, out HIDP_CAPS caps);
    [DllImport("hid.dll")] static extern int HidP_GetValueCaps(RT t, [Out] HIDP_VALUE_CAPS[] caps, ref ushort len, IntPtr pp);
    [DllImport("hid.dll")] static extern int HidP_SetUsageValue(RT t, ushort page, ushort link, ushort usage, uint val, IntPtr pp, byte[] report, uint len);
    [DllImport("hid.dll")] static extern int HidP_GetUsageValue(RT t, ushort page, ushort link, ushort usage, out uint val, IntPtr pp, byte[] report, uint len);
    [DllImport("hid.dll")] static extern bool HidD_SetOutputReport(IntPtr h, byte[] report, uint len);
    [DllImport("hid.dll")] static extern bool HidD_GetFeature(IntPtr h, byte[] report, uint len);

    [DllImport("setupapi.dll", CharSet = CharSet.Unicode)]
    static extern IntPtr SetupDiGetClassDevs(ref Guid g, IntPtr e, IntPtr w, int f);
    [DllImport("setupapi.dll")]
    static extern bool SetupDiEnumDeviceInterfaces(IntPtr s, IntPtr d, ref Guid g, int i, ref SP_DEVICE_INTERFACE_DATA data);
    [DllImport("setupapi.dll", CharSet = CharSet.Unicode)]
    static extern bool SetupDiGetDeviceInterfaceDetail(IntPtr s, ref SP_DEVICE_INTERFACE_DATA d, ref SP_DEVICE_INTERFACE_DETAIL_DATA det, int size, IntPtr r, IntPtr di);
    [DllImport("setupapi.dll")] static extern bool SetupDiDestroyDeviceInfoList(IntPtr s);
    [DllImport("kernel32.dll", CharSet = CharSet.Unicode)]
    static extern IntPtr CreateFile(string p, uint a, uint sh, IntPtr s, uint d, uint f, IntPtr t);
    [DllImport("kernel32.dll")] static extern bool CloseHandle(IntPtr h);
    [DllImport("kernel32.dll")] static extern int GetLastError();

    public static string DevicePath;
    public static int MinLevel = -1, MaxLevel = -1;
    public static byte OutReportId, FeatReportId;
    static int _outLen, _featLen;

    // Walks every HID collection looking for the one that declares the backlight
    // usage as an Output value. Records the report ids and lengths we need.
    public static bool Locate()
    {
        Guid g; HidD_GetHidGuid(out g);
        IntPtr set = SetupDiGetClassDevs(ref g, IntPtr.Zero, IntPtr.Zero, DIGCF_PRESENT | DIGCF_DEVICEINTERFACE);
        try
        {
            for (int i = 0; ; i++)
            {
                var did = new SP_DEVICE_INTERFACE_DATA(); did.cbSize = Marshal.SizeOf(did);
                if (!SetupDiEnumDeviceInterfaces(set, IntPtr.Zero, ref g, i, ref did)) break;
                var det = new SP_DEVICE_INTERFACE_DETAIL_DATA(); det.cbSize = IntPtr.Size == 8 ? 8 : 6;
                if (!SetupDiGetDeviceInterfaceDetail(set, ref did, ref det, Marshal.SizeOf(det), IntPtr.Zero, IntPtr.Zero)) continue;

                IntPtr h = CreateFile(det.DevicePath, 0, FILE_SHARE_READ | FILE_SHARE_WRITE, IntPtr.Zero, OPEN_EXISTING, 0, IntPtr.Zero);
                if (h == new IntPtr(-1)) continue;

                IntPtr pp;
                bool hit = false;
                if (HidD_GetPreparsedData(h, out pp))
                {
                    HIDP_CAPS caps;
                    if (HidP_GetCaps(pp, out caps) == HIDP_STATUS_SUCCESS && caps.NumberOutputValueCaps > 0)
                    {
                        ushort n = caps.NumberOutputValueCaps;
                        var vc = new HIDP_VALUE_CAPS[n];
                        if (HidP_GetValueCaps(RT.Output, vc, ref n, pp) == HIDP_STATUS_SUCCESS)
                        {
                            foreach (var v in vc)
                            {
                                if (v.UsagePage == PAGE_CONSUMER && v.UsageMin == USAGE_KBD_BACKLIGHT)
                                {
                                    DevicePath = det.DevicePath;
                                    OutReportId = v.ReportID;
                                    MinLevel = v.LogicalMin; MaxLevel = v.LogicalMax;
                                    _outLen = caps.OutputReportByteLength;
                                    _featLen = caps.FeatureReportByteLength;

                                    // Find the Feature report carrying the same usage, for read-back.
                                    FeatReportId = 0;
                                    if (caps.NumberFeatureValueCaps > 0)
                                    {
                                        ushort fn = caps.NumberFeatureValueCaps;
                                        var fc = new HIDP_VALUE_CAPS[fn];
                                        if (HidP_GetValueCaps(RT.Feature, fc, ref fn, pp) == HIDP_STATUS_SUCCESS)
                                            foreach (var f in fc)
                                                if (f.UsagePage == PAGE_CONSUMER && f.UsageMin == USAGE_KBD_BACKLIGHT)
                                                    FeatReportId = f.ReportID;
                                    }
                                    hit = true; break;
                                }
                            }
                        }
                    }
                    HidD_FreePreparsedData(pp);
                }
                CloseHandle(h);
                if (hit) return true;
            }
        }
        finally { SetupDiDestroyDeviceInfoList(set); }
        return false;
    }

    static IntPtr Open(uint access)
    {
        return CreateFile(DevicePath, access, FILE_SHARE_READ | FILE_SHARE_WRITE, IntPtr.Zero, OPEN_EXISTING, 0, IntPtr.Zero);
    }

    public static int Get()
    {
        if (FeatReportId == 0) return -1;
        IntPtr h = Open(GENERIC_READ);
        if (h == new IntPtr(-1)) throw new Exception("open for read failed, win32 error " + GetLastError());
        try
        {
            IntPtr pp;
            if (!HidD_GetPreparsedData(h, out pp)) throw new Exception("HidD_GetPreparsedData failed");
            try
            {
                var buf = new byte[_featLen];
                buf[0] = FeatReportId;
                if (!HidD_GetFeature(h, buf, (uint)buf.Length))
                    throw new Exception("HidD_GetFeature failed, win32 error " + GetLastError());
                uint val;
                int st = HidP_GetUsageValue(RT.Feature, PAGE_CONSUMER, 0, USAGE_KBD_BACKLIGHT, out val, pp, buf, (uint)buf.Length);
                if (st != HIDP_STATUS_SUCCESS) throw new Exception("HidP_GetUsageValue failed, status 0x" + st.ToString("X8"));
                return (int)val;
            }
            finally { HidD_FreePreparsedData(pp); }
        }
        finally { CloseHandle(h); }
    }

    public static void Set(int level)
    {
        IntPtr h = Open(GENERIC_READ | GENERIC_WRITE);
        if (h == new IntPtr(-1)) throw new Exception("open for write failed, win32 error " + GetLastError());
        try
        {
            IntPtr pp;
            if (!HidD_GetPreparsedData(h, out pp)) throw new Exception("HidD_GetPreparsedData failed");
            try
            {
                var buf = new byte[_outLen];
                buf[0] = OutReportId;
                int st = HidP_SetUsageValue(RT.Output, PAGE_CONSUMER, 0, USAGE_KBD_BACKLIGHT, (uint)level, pp, buf, (uint)buf.Length);
                if (st != HIDP_STATUS_SUCCESS) throw new Exception("HidP_SetUsageValue failed, status 0x" + st.ToString("X8"));
                if (!HidD_SetOutputReport(h, buf, (uint)buf.Length))
                    throw new Exception("HidD_SetOutputReport failed, win32 error " + GetLastError());
            }
            finally { HidD_FreePreparsedData(pp); }
        }
        finally { CloseHandle(h); }
    }
}
'@

if (-not [KbdLight]::Locate()) {
    throw 'No HID collection exposing the keyboard-backlight usage (Consumer 0x007B) was found. Is the Type Cover attached?'
}

$min = [KbdLight]::MinLevel
$max = [KbdLight]::MaxLevel
$current = [KbdLight]::Get()

function Format-Level([int]$v) {
    $match = $StateLevels.GetEnumerator() | Where-Object { $_.Value -eq $v } | Select-Object -First 1
    if ($null -ne $match) { "$v ($($match.Key))" } else { "$v (not a hardware state)" }
}

if ($PSCmdlet.ParameterSetName -eq 'Read') {
    "Device  : $([KbdLight]::DevicePath)"
    "Reports : output id $([KbdLight]::OutReportId), feature id $([KbdLight]::FeatReportId)"
    "Range   : $min..$max  (holds only $($StateLevels.Values -join ', '))"
    if ($current -ge 0) { "Level   : $(Format-Level $current)" } else { "Level   : (no feature report to read back)" }
    return
}

if ($PSCmdlet.ParameterSetName -eq 'State') {
    $target = $StateLevels[$State]
} elseif ($Level -match '^[+-]\d+$') {
    if ($current -lt 0) { throw 'Relative steps need a readable current level, which this device did not provide.' }
    $target = $current + [int]$Level
} elseif ($Level -match '^\d+$') {
    $target = [int]$Level
} else {
    throw "Level must be $min-$max, or a signed step such as '+3' / '-3'. Got '$Level'."
}

$target = [Math]::Max($min, [Math]::Min($max, $target))

[KbdLight]::Set($target)
Start-Sleep -Milliseconds 200
$after = [KbdLight]::Get()

"Keyboard backlight level: $(Format-Level $current) -> $(Format-Level $after)"
if ($target -gt 0) { "Applies next time the keyboard wakes - a write alone does not light the keys." }
if ($after -ne $target) {
    Write-Warning "Asked for $target but hardware settled on $after. Use -State for the levels that hold."
}
