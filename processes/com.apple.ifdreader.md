---
name: "com.apple.ifdreader"
summary: "Loads the driver bundle for a connected USB smart card reader, so macOS can use the reader and its card."
summary_basis: documented
path: "/System/Library/CryptoTokenKit/com.apple.ifdreader.slotd/Contents/MacOS/com.apple.ifdreader"
kind: daemon
launchd_labels: ["com.apple.ifdreader"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.ifdreader

Loads the driver bundle for a connected USB smart card reader, so macOS can use the reader and its card.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | USB smart card readers, Smart card and USB token drivers from third parties, Digital signature and ID card software that uses a reader |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.ifdreader](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.ifdreader%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.ifdreader%3A%20&process=com.apple.ifdreader) |

## What it does

A system daemon that launchd runs as root and keeps alive, it loads PCSClite driver bundles, according to its man page. Third-party guides name the process of Apple's own CCID driver as usbsmartcardreaderd; bundle drivers, such as Ludovic Rousseau's CCID driver that ships with macOS, are the other route.

**History.** A February 2015 article shows it in OS X Yosemite, and its man page is dated November 16, 2016. Since macOS Sonoma in 2023, Apple's own CCID driver is the default.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ifdreader"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CryptoTokenKit/com.apple.ifdreader.slotd/Contents/MacOS/com.apple.ifdreader`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.6 to 1.7 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Apps would probably lose readers and tokens that depend on a driver bundle. Readers using Apple's own CCID driver may not be affected. (inferred)

## Why it gets busy

- A USB smart card reader is plugged in, and the daemon looks for a matching driver. (documented)

## What you can do

- If a reader fails on macOS Sonoma or later, switch to the legacy CCID driver: sudo defaults write /Library/Preferences/com.apple.security.smartcard useIFDCCID -bool yes. Unplug the reader, restart the Mac, then reconnect it. **Risk:** The guide calls this temporary, as it restores the pre-Sonoma driver. To undo it, set the value to no, restart the Mac and reconnect the reader. ([reported](https://t1t.gitbook.io/t1c-js-guide-v3/miscellaneous/troubleshooting/mac-osx-sonoma-and-higher-smart-card-reader-issue))
- After changing a driver's configuration, run sudo killall -SIGKILL -m '.\*com.apple.ifdreader', then reconnect the reader to reload the daemon. **Risk:** Probably cuts off any app using a card through this daemon. The advice dates from OS X Yosemite, but a newer guide repeats it. ([reported](https://ludovicrousseau.blogspot.com/2015/02/debug-smart-card-reader-driver-on.html))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicySysAdminFiles`.
- **Entitlements:** 3, among them private user data (1), credentials and keys (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `com.apple.private.ctk.slot-type`

**Other:** `com.apple.private.backgroundtaskmanagement.manage`

</details>

## Files

- `/usr/local/libexec/SmartCardServices/drivers/`: Folder for third-party reader driver bundles. ([source](https://github.com/stricker67-ai/dsc-signer))
- `/usr/libexec/SmartCardServices/drivers/ifd-ccid.bundle`: The CCID driver bundle that ships with macOS. Path as given in a 2015 article. ([source](https://ludovicrousseau.blogspot.com/2015/02/debug-smart-card-reader-driver-on.html))
- `/Library/Preferences/com.apple.security.smartcard.plist`: Smart card preferences, including the useIFDCCID driver choice if set. ([source](https://t1t.gitbook.io/t1c-js-guide-v3/miscellaneous/troubleshooting/mac-osx-sonoma-and-higher-smart-card-reader-issue))
- `/System/Library/LaunchDaemons/com.apple.ifdreader.plist`: The daemon's launchd job. ([source](https://ludovicrousseau.blogspot.com/2015/02/debug-smart-card-reader-driver-on.html))

## launchd jobs

- `com.apple.ifdreader` (daemon): `/System/Library/LaunchDaemons/com.apple.ifdreader.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Failed to register IFD/CCID driver after installing vsmartcard 0.9 on Mac OS 15.3.2](https://github.com/frankmorgner/vsmartcard/issues/303) (GitHub, 2025-03-16): Logs of a failed driver registration, with device ID experiments that got it loading.
2. [Debug a smart card reader driver on Yosemite](https://ludovicrousseau.blogspot.com/2015/02/debug-smart-card-reader-driver-on.html) (Ludovic Rousseau's blog, 2015-02-13): The CCID driver's author shows how the daemon starts, restarts and logs.
3. [dsc-signer: Sign PDFs with an Indian Class-3 DSC USB token](https://github.com/stricker67-ai/dsc-signer) (GitHub): How Apple's driver has overridden vendor drivers since Sonoma, with steps to switch, restart the daemons and check logs.
4. [Mac OSX Sonoma and higher Smart-card reader issue](https://t1t.gitbook.io/t1c-js-guide-v3/miscellaneous/troubleshooting/mac-osx-sonoma-and-higher-smart-card-reader-issue) (T1C documentation): Steps to switch drivers and undo it, with commands to list readers, cards and logs.

## Not known yet

- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss com.apple.ifdreader

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.ifdreader](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.ifdreader%3A%20&process=com.apple.ifdreader) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.ifdreader%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.ifdreader.md)
