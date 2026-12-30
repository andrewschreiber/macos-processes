---
name: "installerdiagd"
summary: "Probably the background helper of Apple's private, undocumented InstallerDiagnostics framework, which appears to support diagnostics for macOS installs and upgrades."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/InstallerDiagnostics.framework/Versions/A/Resources/installerdiagd"
kind: daemon
launchd_labels: ["com.apple.InstallerDiagnostics.installerdiagd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# installerdiagd

Probably the background helper of Apple's private, undocumented InstallerDiagnostics framework, which appears to support diagnostics for macOS installs and upgrades.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | macOS installation and upgrades |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about installerdiagd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22installerdiagd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=installerdiagd%3A%20&process=installerdiagd) |

## What it does

launchd defines it as a system daemon that runs as root and offers one Mach service, com.apple.InstallerDiagnostics.installerdiagd, so other processes can call it on request. In a macOS 11.3 beta install log, Apple's OSInstaller process writes an InstallerDiagnostics message about looking for a prior build, but no source found explains what the daemon itself does.

**History.** It has existed since at least macOS Sierra (10.12): a June 2017 heise.de process list has it at the same path.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.installerdiagd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/InstallerDiagnostics.framework/Versions/A/Resources/installerdiagd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.InstallerDiagnostics.installerdiagd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.InstallerDiagnostics.installerdiagd`.

## launchd jobs

- `com.apple.InstallerDiagnostics.installerdiagd` (daemon): `/System/Library/LaunchDaemons/com.apple.InstallerDiagnostics.installerdiagd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss installerdiagd

Seen it use too much CPU, or know what is missing here? [Open an issue about installerdiagd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=installerdiagd%3A%20&process=installerdiagd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22installerdiagd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/installerdiagd.md)
