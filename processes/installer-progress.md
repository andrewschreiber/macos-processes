---
name: "Installer Progress"
summary: "Shows the full-screen progress display during macOS installs and updates, and takes part in progress reporting during startup."
summary_basis: reported
path: "/System/Library/CoreServices/Installer Progress.app/Contents/MacOS/Installer Progress"
kind: daemon
launchd_labels: ["com.apple.InstallerProgress"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Installer Progress

Shows the full-screen progress display during macOS installs and updates, and takes part in progress reporting during startup.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/installer-progress)

## Normal or not?

Messages such as "Unable to get phases" or "phaseName = (null)" are not proof of a fault: in a 2018 log, the progress screen still appeared after them.

## Is Installer Progress a virus?

The genuine Installer Progress is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.Installer-Progress"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Installer Progress.app/Contents/MacOS/Installer Progress`.

## Can I disable Installer Progress?

- Probably no progress screen during macOS installs and updates; no source describes the effect. (inferred)

**`launchctl disable`** (`com.apple.InstallerProgress`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does Installer Progress do?

Posted logs show it tracking named phases by percentage, including Boot 1, Language Chooser and OS Installer; in a 2018 system log, loginwindow registered the phases loginwindow Boot and IOKit Boot. On macOS 27.3 it is a launchd daemon that runs as root and starts at load.

**Starts.** At startup.

**Connected with.** macOS installation, macOS updates, Startup progress screen.

**History.** It dates from 2018 or earlier: it appears in an April 2018 log of a macOS 10.13.3 update.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.InstallerProgress`.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.SkyLight.loginwindow`

</details>

## launchd jobs

- `com.apple.InstallerProgress` (daemon): `/System/Library/LaunchDaemons/com.apple.InstallerProgress.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [macos11.3b5install.log](https://gist.github.com/trodemaster/d97ea7803e3be9ff1b5af810e202822e) (gist.github.com, 2021-03-28): Full macOS 11.3 beta install log showing the process moving through its phases.
2. [system.log from 11-29-2018](https://gist.github.com/catbeardprime/ec18889e037aef85e550e39b027d4cc2) (gist.github.com, 2018-11-29): Startup log showing loginwindow calling the process and registering boot phases.
3. [macOS 10.13.3 Update FAIL](https://gist.github.com/johngrimes/3822c94c60c6c5babc6d42c2dff9fd89) (gist.github.com, 2018): Log of a failed update; its crash report names macOS Installer, not this process.

## What is missing

Why it gets busy, fixes specific to this process, a supported way to turn it off, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about Installer Progress](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Installer%20Progress%3A%20&process=Installer%20Progress) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Installer%20Progress%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
