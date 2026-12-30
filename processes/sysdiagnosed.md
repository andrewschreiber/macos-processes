---
name: "sysdiagnosed"
summary: "Daemon for the sysdiagnose tool, which archives logs, reports and system state for troubleshooting and bug reports to Apple."
summary_basis: documented
path: "/usr/libexec/sysdiagnosed"
kind: daemon
launchd_labels: ["com.apple.sysdiagnose","com.apple.sysdiagnose"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# sysdiagnosed

Daemon for the sysdiagnose tool, which archives logs, reports and system state for troubleshooting and bug reports to Apple.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | sysdiagnose command in Terminal, Activity Monitor \> System Diagnostics, Control-Option-Command-Shift-Period shortcut, Bug reports to Apple |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about sysdiagnosed](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sysdiagnosed%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sysdiagnosed%3A%20&process=sysdiagnosed) |

## What it does

launchd starts it as root under the job com.apple.sysdiagnose, which also registers a CacheDelete service, so it probably takes part in macOS storage cleanup. Its man page says not to run it by hand, and a collection can include a spindump, several seconds of fs\_usage and top output, kernel zone data and network status.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.sysdiagnosed"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/sysdiagnosed`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the sysdiagnose command, keyboard shortcut and System Diagnostics in Activity Monitor could not produce an archive. (inferred)

## Why it gets busy

- Someone started a sysdiagnose from Terminal, Activity Monitor or the keyboard shortcut. ([reported](https://eclecticlight.co/2026/06/27/explainer-sysdiagnose-and-logarchives/))
- Control-Option-Command-Shift-Period was pressed, perhaps by accident, which starts a collection. ([documented](https://unix.com/man-page/mojave/1/sysdiagnose/))
- Archives pile up: one MacRumors user reported about 300 GB in /var/tmp, each roughly 295 MB. ([reported](https://forums.macrumors.com/threads/sysdiagnose-is-killing-my-computer.2211571), not rechecked)

**Normal or not?** A requested collection takes several minutes, then macOS should show where the archive was saved, normally /var/tmp.

## What you can do

- Cancel a collection started from the command line with a Control key combination, listed in man sysdiagnose. **Risk:** The archive may be incomplete. ([documented](https://unix.com/man-page/mojave/1/sysdiagnose/))
- In /private/var/tmp, delete only the sysdiagnose\_\*.tar.gz files you no longer need, and leave other files alone. **Risk:** You lose their diagnostic evidence, so keep any that Apple or your support team still needs. (inferred)
- When you need an archive, run sudo sysdiagnose -f with a folder you choose, so the file is easy to find and remove later. **Risk:** The archive holds extensive system data, including logs and crash reports. Choose a private folder. ([documented](https://unix.com/man-page/mojave/1/sysdiagnose/))

## What it can reach

- **Entitlements:** 19, among them protected system storage (3), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.sysdiagnose.CacheDelete`, `com.apple.sysdiagnose.kernel.ipc`, `com.apple.sysdiagnose.service.xpc`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.appinstalld`, `com.apple.private.security.storage.sysdiagnose.sysdiagnose`, `com.apple.rootless.volume.iSCHardware`

**Network and iCloud:** `com.apple.private.network.intcoproc.restricted`

**Other:** `com.apple.TapToRadarKit.service-access`, `com.apple.bluetooth.system`, `com.apple.private.MobileContainerManager.otherIdLookup`, `com.apple.private.clouddocs.read-diagnostic-metadata`, `com.apple.private.debug_port`, `com.apple.private.diagnostics`, `com.apple.private.fileprovider.read-diagnostic-metadata`, `com.apple.private.logging.diagnostic`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sysdiagnose.remote`, `com.apple.private.sysdiagnose.remote.trusted`, `com.apple.private.sysdiagnose_helper`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Files

- `/var/tmp/sysdiagnose_*.tar.gz`: /var/tmp/: Normal place for finished archives. The -f option selects another folder. Archives contain personal information. ([source](https://eclecticlight.co/2026/06/27/explainer-sysdiagnose-and-logarchives/))

## launchd jobs

- `com.apple.sysdiagnose` (daemon): `/System/Library/LaunchDaemons/com.apple.sysdiagnose.darwinos.plist`
- `com.apple.sysdiagnose` (daemon): `/System/Library/LaunchDaemons/com.apple.sysdiagnose.plist`

## Security history

- [CVE-2026-132331](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3: An app may be able to gain root privileges. Apple names the component sysdiagnose, not this process.
- [CVE-2020-9786](https://support.apple.com/103028), fixed in Security Update 2020-002 Mojave and Security Update 2020-002 High Sierra: An application may be able to trigger a sysdiagnose. Apple names the component sysdiagnose, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Explainer: sysdiagnose and logarchives](https://eclecticlight.co/2026/06/27/explainer-sysdiagnose-and-logarchives/) (The Eclectic Light Company, 2026-06-27): Explains the log archive inside a sysdiagnose, how entries are lost over time, and which macOS versions open it.
2. [More useful information gleaned from sysdiagnose](https://eclecticlight.co/2016/02/08/more-useful-information-gleaned-from-sysdiagnose/) (The Eclectic Light Company, 2016-02-08): Explains which output files help with which problems. Old, so file names may differ.
3. [sysdiagnose(1) man page, macOS Mojave](https://unix.com/man-page/mojave/1/sysdiagnose/) (unix.com): Lists options, including collecting only logs or skipping parts. It is from Mojave, so check your local copy.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss sysdiagnosed

Seen it use too much CPU, or know what is missing here? [Open an issue about sysdiagnosed](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sysdiagnosed%3A%20&process=sysdiagnosed) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sysdiagnosed%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sysdiagnosed.md)
