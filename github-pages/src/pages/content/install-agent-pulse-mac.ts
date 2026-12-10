import { RELEASES_URL } from '../../hooks/useLatestRelease';
import { homeAnchor } from '../links';
import type { SeoPage } from '../types';

const appleGuide = 'https://support.apple.com/en-us/102445';
const images = 'https://cdsassets.apple.com/live/7WUAS350/images/macos/sequoia/';

const page: SeoPage = {
  slug: 'install-agent-pulse-mac',
  group: 'guide',
  title: 'How to Install Agent Pulse on Mac and Open It the First Time',
  h1: 'Install Agent Pulse on your Mac',
  description:
    'Choose the right Mac download and follow the first-launch steps in Privacy & Security, with macOS screenshots showing where to find Open Anyway.',
  eyebrow: 'MAC INSTALLATION',
  lede:
    'If your Mac says “Agent Pulse” Not Opened, the app may already be installed correctly. The current Mac release lacks Apple Developer ID signing and notarization. If you trust the release you downloaded, you can approve that copy of Agent Pulse in System Settings.',
  updated: '2026-12-10',
  sections: [
    {
      heading: '1. Choose the download for your Mac',
      paragraphs: [
        'Open the **Apple menu → About This Mac**. If you see **Chip** followed by Apple M1, M2 or another M-series chip, choose **Apple Silicon**. If you see **Processor** followed by Intel, choose **Intel**.',
        `Use the macOS buttons in the [Agent Pulse download section](${homeAnchor('download')}). They point to the disk images on the [official GitHub release](${RELEASES_URL}).`,
      ],
    },
    {
      heading: '2. Move Agent Pulse into Applications',
      paragraphs: [
        'In Finder, open **Downloads** and double-click the Agent Pulse disk image (the file ending in `.dmg`). Drag **Agent Pulse** into **Applications**. Once the copy finishes, open **Applications** in Finder and double-click **Agent Pulse**.',
        `If the app opens, installation is complete. If macOS says Apple could not verify the app, choose **Done** and continue to step 3. If the alert says the app is damaged or will damage your computer, stop here and follow [Apple’s guidance for that alert](${appleGuide}).`,
      ],
      figure: {
        src: images + 'macos-sequoia-app-not-opened-could-not-verify-free-from-malware.png',
        width: 520, height: 464,
        alt: 'macOS verification alert with Move to Trash and Done buttons.',
        caption: `Choose **Done**. Apple’s example shows “Example App.” Your alert should name **Agent Pulse**. [Screenshot from Apple Support](${appleGuide})`,
      },
    },
    {
      heading: '3. Find Agent Pulse in Privacy & Security',
      paragraphs: [
        'Open the **Apple menu → System Settings**. Select **Privacy & Security** in the sidebar, then scroll down to **Security**. Look for the message that names **Agent Pulse** as the app that was blocked.',
        'Beside that message, click **Open Anyway**. On versions that show **Open** here first, click it and then choose **Open Anyway** in the confirmation. Leave the general setting for allowed app sources as it is.',
      ],
      figure: {
        src: images + 'macos-sequoia-system-settings-privacy-and-security-open-app-anyway.png',
        width: 1430, height: 1226,
        alt: 'macOS Privacy & Security settings showing Open Anyway beside a blocked app in the Security section.',
        caption: `Look for **Open Anyway** beside the app name. This macOS Sequoia example uses “Example App.” [Screenshot from Apple Support](${appleGuide})`,
      },
    },
    {
      heading: '4. Confirm and open Agent Pulse',
      paragraphs: [
        'Check that the confirmation names **Agent Pulse**. Confirm that you want to open it and authenticate with your Mac login if prompted. macOS saves an exception for this copy. You can now open Agent Pulse from **Applications**.',
      ],
    },
  ],
  faq: [
    {
      question: 'Why can’t I see Open Anyway?',
      answer:
        'Try opening Agent Pulse from Applications once more, dismiss the verification alert, then return to Privacy & Security. Apple says the button is available for about an hour after an opening attempt. On a managed work or school Mac, your administrator may control this setting. [Apple’s instructions](https://support.apple.com/guide/mac-help/mh40617/mac)',
    },
    {
      question: 'What happens when I update?',
      answer:
        'Mac updates are installed manually. Download the newer disk image from the official release, quit Agent Pulse, and replace the copy in Applications. If macOS asks you to verify the new copy, follow the first-launch steps again.',
    },
  ],
};

export default page;
