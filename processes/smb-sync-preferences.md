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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| Connected with | File Sharing, SMB server settings |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26, 27) |
| Discuss | [GitHub issues about smb-sync-preferences](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22smb-sync-preferences%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=smb-sync-preferences%3A%20&process=smb-sync-preferences) |

## What it does

launchd runs it as root, and the man page says it is used by launchd only. An older Apple source header says software changes SMB server settings through the SystemConfiguration preferences API, a launchd job then synchronizes them to the SMB configuration, and this tool runs that synchronization explicitly.

**History.** The man page is dated February 3, 2011. The launchd job is com.apple.smb.server.preferences in older Apple source and com.apple.smb.preferences in macOS 27.3.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.smb-sync-preferences"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/smb-sync-preferences`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- SMB server settings changes would probably not reach the server's configuration. ([inferred](https://github.com/aosm/smb/blob/master/lib/smb/smb_preferences.h))

**Supported way to turn it off.** System Settings \> General \> Sharing \> File Sharing turns SMB file sharing off. It is not confirmed that this also stops the synchronization job.

## Why it gets busy

- SMB server preferences are modified. ([documented](https://www.unix.com/man-page/mojave/8/smb-sync-preferences/))
- Its launchd job also starts when loaded, so a run without any settings change can be expected. (documented)

## What it can reach

- **Entitlements:** none.

## Files

- `/Library/Preferences/SystemConfiguration/com.apple.smb.server.plist`: Main SMB configuration. The smbd man page says system services update it and it should not be edited by hand. ([source](https://manp.gs/mac/8/smbd))

## launchd jobs

- `com.apple.smb.preferences` (daemon): `/System/Library/LaunchDaemons/com.apple.smb.preferences.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [com.apple.smb.server.preferences.plist](https://github.com/unofficial-opensource-apple/samba/blob/master/tools/com.apple.smb.server.preferences.plist) (GitHub (mirror of Apple open source)): An early launchd job for the tool, with its watched file and timeout.
2. [smb\_preferences.h](https://github.com/aosm/smb/blob/master/lib/smb/smb_preferences.h) (GitHub (mirror of Apple open source)): Apple's comments on how SMB server preferences are changed and synchronized, in old code.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss smb-sync-preferences

Seen it use too much CPU, or know what is missing here? [Open an issue about smb-sync-preferences](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=smb-sync-preferences%3A%20&process=smb-sync-preferences) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22smb-sync-preferences%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/smb-sync-preferences.md)
