<#
.SYNOPSIS
    Interactive self-test for keyboard-backlight.ps1 on a Surface Type Cover.

.DESCRIPTION
    *** KNOWN FLAWED -- DO NOT TRUST ITS RESULTS. ***
    This harness sequences its steps with Read-Host, so the operator presses
    Enter ON THE COVER immediately before every measured write. Physical input
    is exactly what lights this keyboard, so each test effectively lit the keys
    itself and then credited the write. It reported full software control on a
    machine that has none. Kept only as a record of that mistake; it needs
    mouse-only or timed sequencing before any result from it means anything.

    Walks through six tests, each of which needs a human to look at the keys,
    and prints a single summary block at the end to report back in one shot.

    Run this yourself in a normal PowerShell window -- it prompts for input,
    so it cannot be driven by an automated/non-interactive shell.

    Nothing here is destructive: it only writes backlight levels the firmware
    already advertises as supported, and it restores your starting level at
    the end.

.EXAMPLE
    .\scripts\keyboard-backlight-selftest.ps1
#>
[CmdletBinding()]
param()

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$main = Join-Path $PSScriptRoot 'keyboard-backlight.ps1'
if (-not (Test-Path $main)) { throw "Cannot find keyboard-backlight.ps1 next to this script ($main)." }

# Dot-source purely to get the [KbdLight] type; its read-mode output is noise here.
. $main | Out-Null
if (-not [KbdLight]::Locate()) { throw 'Backlight collection not found. Is the Type Cover attached?' }

$script:Results = [ordered]@{}
$script:StartLevel = [KbdLight]::Get()

function Write-Head([string]$n, [string]$title) {
    Write-Host ''
    Write-Host ("=" * 68) -ForegroundColor DarkGray
    Write-Host " TEST $n  $title" -ForegroundColor Cyan
    Write-Host ("=" * 68) -ForegroundColor DarkGray
}

function Wait-Ready([string]$msg) {
    Write-Host ''
    Write-Host "  SETUP: $msg" -ForegroundColor Yellow
    Read-Host '  Press Enter when ready'
}

function Ask([string]$id, [string]$question, [string[]]$options) {
    Write-Host ''
    Write-Host "  $question" -ForegroundColor White
    for ($i = 0; $i -lt $options.Count; $i++) { Write-Host "    [$($i+1)] $($options[$i])" }
    while ($true) {
        $a = Read-Host '  Choice'
        if ($a -match '^\d+$' -and [int]$a -ge 1 -and [int]$a -le $options.Count) {
            $script:Results[$id] = $options[[int]$a - 1]
            return
        }
        Write-Host '  Enter one of the listed numbers.' -ForegroundColor Red
    }
}

function Set-Level([int]$v) { [KbdLight]::Set($v); Start-Sleep -Milliseconds 400 }

Write-Host ''
Write-Host 'Keyboard backlight self-test' -ForegroundColor Green
Write-Host "Starting level register: $script:StartLevel"
Write-Host 'Six short tests. Watch the KEYS, not the screen.'

# ---------------------------------------------------------------- T1 + T2
# The core question: when the keys are genuinely lit, can a write change them?
Write-Head 1 'Can a write turn OFF a lit keyboard?'
Wait-Ready 'Use the cover''s own backlight key to light the keys, and leave them LIT.'
Write-Host '  writing Off (0)...'
Set-Level 0
Start-Sleep -Seconds 1
Ask 'T1_write_off' 'What did the lit keyboard do?' @(
    'Went dark - the write worked',
    'Stayed lit - the write did nothing',
    'Dimmed but did not go fully dark'
)

Write-Head 2 'Can a write turn it back ON?'
Write-Host '  writing High (12)...'
Set-Level 12
Start-Sleep -Seconds 1
Ask 'T2_write_on' 'What happened?' @(
    'Lit up - the write worked',
    'Stayed dark - the write did nothing'
)

# ---------------------------------------------------------------- T3
# If levels are real, three writes should give three visibly different outputs.
Write-Head 3 'Are the intermediate levels real?'
Wait-Ready 'Make sure the keys are LIT (hardware key if needed). I will step Low -> Medium -> High.'
foreach ($lv in 3, 6, 12) {
    Write-Host "  writing $lv..."
    Set-Level $lv
    Start-Sleep -Seconds 2
}
Ask 'T3_levels' 'Did you see three distinct brightness steps?' @(
    'Yes - three clearly different levels',
    'Only two were distinguishable',
    'No change at all between them',
    'Keys were dark the whole time'
)

# ---------------------------------------------------------------- T4
# Does the host-visible register EVER reflect the hardware key?
Write-Head 4 'Does the register track the hardware key?'
Write-Host '  Sampling the register for 20 seconds.'
Wait-Ready 'When I say go, cycle the cover''s backlight key through ALL its levels.'
Write-Host '  GO - press the backlight key repeatedly...' -ForegroundColor Green
$seen = New-Object System.Collections.Generic.List[int]
$sw = [Diagnostics.Stopwatch]::StartNew()
while ($sw.Elapsed.TotalSeconds -lt 20) {
    $v = [KbdLight]::Get()
    if (-not $seen.Contains($v)) { $seen.Add($v); Write-Host "    register -> $v" }
    Start-Sleep -Milliseconds 250
}
$script:Results['T4_register_values'] = ($seen -join ', ')
Write-Host "  distinct register values seen: $($seen -join ', ')"
Ask 'T4_key_visible' 'While you were pressing it, did the backlight visibly change?' @(
    'Yes - it cycled through levels',
    'No - nothing visible happened'
)

# ---------------------------------------------------------------- T5
# The original complaint: after the idle timer, can software bring it back?
Write-Head 5 'Can a write recover the backlight after the idle timer?'
Write-Host '  Set the keys LIT, then stop touching the keyboard and let them go dark on their own.'
Write-Host '  This may take 30-60 seconds. Use the MOUSE only to continue.'
Wait-Ready 'Confirm the keys have gone DARK by themselves (do not press any key).'
$before = [KbdLight]::Get()
$targ = if ($before -eq 12) { 3 } else { 12 }
Write-Host "  register reads $before while dark; writing $targ (a genuine change)..."
Set-Level $targ
Start-Sleep -Seconds 2
Ask 'T5_idle_recover' 'Did the keyboard light up?' @(
    'Yes - the write recovered it',
    'No - stayed dark'
)
$script:Results['T5_register_while_dark'] = $before

# ---------------------------------------------------------------- T6
# Does physical input re-arm whatever the write needs?
Write-Head 6 'Does typing first make the write work?'
Wait-Ready 'Type a few keys to wake the backlight, then press Enter immediately.'
$b6 = [KbdLight]::Get()
$t6 = if ($b6 -eq 12) { 3 } else { 12 }
Write-Host "  writing $t6..."
Set-Level $t6
Start-Sleep -Seconds 1
Ask 'T6_after_typing' 'Did the brightness change to the new level?' @(
    'Yes - changed right after typing',
    'No - ignored even right after typing',
    'Keys were already dark again'
)

# ---------------------------------------------------------------- summary
Write-Host ''
Write-Host 'Restoring your starting level...' -ForegroundColor DarkGray
try { [KbdLight]::Set($script:StartLevel) } catch { Write-Warning "restore failed: $($_.Exception.Message)" }

$lines = @()
$lines += '----- BACKLIGHT SELF-TEST RESULTS -----'
$lines += "start_level: $script:StartLevel"
foreach ($k in $script:Results.Keys) { $lines += ("{0}: {1}" -f $k, $script:Results[$k]) }
$lines += '---------------------------------------'
$report = $lines -join [Environment]::NewLine

Write-Host ''
Write-Host $report -ForegroundColor Green

$out = Join-Path $env:TEMP 'backlight-selftest-results.txt'
$report | Out-File -FilePath $out -Encoding utf8
Write-Host ''
Write-Host "Also saved to: $out" -ForegroundColor DarkGray
Write-Host 'Paste the block above back into the conversation.' -ForegroundColor Yellow
