---
name: "smb-sync-preferences"
summary: "Synchronizes the Mac's SMB server preferences, used by File Sharing, when they are modified."
summary_basis: documented
path: "/usr/libexec/smb-sync-preferences"
kind: daemon
launchd_labels: ["com.apple.smb.preferences"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# smb-sync-preferences

Synchronizes the Mac's SMB server preferences, used by File Sharing, when they are modified.

macOS 13 to 27 · Seen in a VM, not yet on a Mac · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/smb-sync-preferences)

## Why it gets busy

- SMB server preferences are modified. ([unix.com](https://www.unix.com/man-page/mojave/8/smb-sync-preferences/), documented)
- Its launchd job also starts when loaded, so a run without any settings change can be expected. (documented)

## Is smb-sync-preferences a virus?

The genuine smb-sync-preferences is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.smb-sync-preferences"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/smb-sync-preferences`.

## Can I disable smb-sync-preferences?

- SMB server settings changes would probably not reach the server's configuration. ([github.com](https://github.com/aosm/smb/blob/master/lib/smb/smb_preferences.h), inferred)

**Supported way to turn it off.** System Settings \> General \> Sharing \> File Sharing turns SMB file sharing off. It is not confirmed that this also stops the synchronization job.

## What does smb-sync-preferences do?

launchd runs it as root, and the man page says it is used by launchd only. An older Apple source header says software changes SMB server settings through the SystemConfiguration preferences API, a launchd job then synchronizes them to the SMB configuration, and this tool runs that synchronization explicitly.

**Starts.** At startup.

**Connected with.** File Sharing, SMB server settings.

**History.** The man page is dated February 3, 2011. The launchd job is com.apple.smb.server.preferences in older Apple source and com.apple.smb.preferences in macOS 27.3.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 26, 27)

## What it can reach

- **Entitlements:** none.

## Files

- `/Library/Preferences/SystemConfiguration/com.apple.smb.server.plist`: Main SMB configuration. The smbd man page says system services update it and it should not be edited by hand. ([source](https://manp.gs/mac/8/smbd))

## launchd jobs

- `com.apple.smb.preferences` (daemon): `/System/Library/LaunchDaemons/com.apple.smb.preferences.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [com.apple.smb.server.preferences.plist](https://github.com/unofficial-opensource-apple/samba/blob/master/tools/com.apple.smb.server.preferences.plist) (GitHub (mirror of Apple open source)): An early launchd job for the tool, with its watched file and timeout.
2. [smb\_preferences.h](https://github.com/aosm/smb/blob/master/lib/smb/smb_preferences.h) (GitHub (mirror of Apple open source)): Apple's comments on how SMB server preferences are changed and synchronized, in old code.

## What is missing

How to tell normal work from a problem, fixes specific to this process, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about smb-sync-preferences](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=smb-sync-preferences%3A%20&process=smb-sync-preferences) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22smb-sync-preferences%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
