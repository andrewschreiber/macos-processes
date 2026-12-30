---
name: "UASysAgent"
summary: "Works for UnmountAssistant, the macOS helper that steps in when a disk cannot be ejected."
summary_basis: documented
path: "/System/Library/CoreServices/UnmountAssistantAgent.app/Contents/Resources/UASysAgent"
kind: daemon
launchd_labels: ["com.apple.unmountassistant.sysagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UASysAgent

Works for UnmountAssistant, the macOS helper that steps in when a disk cannot be ejected.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Ejecting disks in Finder, The dialog that says a disk is in use, Force Eject |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about UASysAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UASysAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UASysAgent%3A%20&process=UASysAgent) |

## What it does

A launchd job runs it as a root daemon from inside UnmountAssistantAgent.app, whose dialog names the blocking process and can offer to force the eject. Apple's man page does not give UASysAgent's part, but it probably inspects other processes to find what holds the disk: it links Apple's symbolication frameworks, and a 2015 log shows it being denied access to another process's task port.

**History.** It appears in a user's log from October 2015, on OS X 10.11 El Capitan. Its man page is dated April 20, 2017.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.UASysAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/UnmountAssistantAgent.app/Contents/Resources/UASysAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the eject dialog could not name some blocking processes, or could not appear correctly. (inferred)

## Why it gets busy

- A disk eject fails because a process still uses the volume. In a 2015 log, UASysAgent appears about a minute before the UnmountAssistantAgent dialog. ([reported](https://groups.google.com/d/topic/comp.sys.mac.system/g747zXlE4FM))

## What you can do

- If a disk will not eject, search Console for UnmountAssistantAgent, whose messages can name the process holding the volume. **Risk:** None to your data; only reads the log. ([reported](https://bombich.com/kb/ccc5/why-cant-i-eject-destination-volume-after-backup-task-has-completed))
- If the log names mds\_stores, add the backup volume to the Spotlight Privacy list. **Risk:** Spotlight stops indexing that volume until you remove it from the list. ([reported](https://bombich.com/kb/ccc5/why-cant-i-eject-destination-volume-after-backup-task-has-completed))
- Run sudo lsof /Volumes/VolumeName in Terminal to list the volume's open files, then stop the process holding them in Activity Monitor. **Risk:** The command only reads, but your Mac may need the process you stop. ([reported](https://eclecticlight.co/2025/01/24/what-to-do-when-macos-wont-let-you-unmount-a-volume/))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.unmountassistant.sysagent`.

## launchd jobs

- `com.apple.unmountassistant.sysagent` (daemon): `/System/Library/LaunchDaemons/com.apple.unmountassistant.sysagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Why can't I eject the destination volume after the backup task has completed?](https://bombich.com/kb/ccc5/why-cant-i-eject-destination-volume-after-backup-task-has-completed) (bombich.com, 2021-04-21): Steps to find the blocking process in Console. Covers the parent app, not UASysAgent by name.
2. [UnmountAssistantAgent(8)](https://manp.gs/mac/8/UnmountAssistantAgent) (manp.gs, 2017-04-20): Apple's man page for the parent app, explaining the eject dialog and force option.
3. [Disk not ejecting](https://groups.google.com/d/topic/comp.sys.mac.system/g747zXlE4FM) (groups.google.com, 2015-10-27): Log lines from UASysAgent and UnmountAssistantAgent during a failed backup drive eject.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss UASysAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about UASysAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UASysAgent%3A%20&process=UASysAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UASysAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/uasysagent.md)
