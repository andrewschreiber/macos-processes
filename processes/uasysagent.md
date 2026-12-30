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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/uasysagent)

## Why it gets busy

- A disk eject fails because a process still uses the volume. In a 2015 log, UASysAgent appears about a minute before the UnmountAssistantAgent dialog. ([groups.google.com](https://groups.google.com/d/topic/comp.sys.mac.system/g747zXlE4FM), reported)

## What you can do

- If a disk will not eject, search Console for UnmountAssistantAgent, whose messages can name the process holding the volume. **Risk:** None to your data; only reads the log. ([bombich.com](https://bombich.com/kb/ccc5/why-cant-i-eject-destination-volume-after-backup-task-has-completed), reported)
- If the log names mds\_stores, add the backup volume to the Spotlight Privacy list. **Risk:** Spotlight stops indexing that volume until you remove it from the list. ([bombich.com](https://bombich.com/kb/ccc5/why-cant-i-eject-destination-volume-after-backup-task-has-completed), reported)
- Run sudo lsof /Volumes/VolumeName in Terminal to list the volume's open files, then stop the process holding them in Activity Monitor. **Risk:** The command only reads, but your Mac may need the process you stop. ([eclecticlight.co](https://eclecticlight.co/2025/01/24/what-to-do-when-macos-wont-let-you-unmount-a-volume/), reported)

## Is UASysAgent a virus?

The genuine UASysAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.UASysAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/UnmountAssistantAgent.app/Contents/Resources/UASysAgent`.

## Can I disable UASysAgent?

- Probably the eject dialog could not name some blocking processes, or could not appear correctly. (inferred)

## What does UASysAgent do?

A launchd job runs it as a root daemon from inside UnmountAssistantAgent.app, whose dialog names the blocking process and can offer to force the eject. Apple's man page does not give UASysAgent's part, but it probably inspects other processes to find what holds the disk: it links Apple's symbolication frameworks, and a 2015 log shows it being denied access to another process's task port.

**Starts.** On demand.

**Connected with.** Ejecting disks in Finder, The dialog that says a disk is in use, Force Eject.

**History.** It appears in a user's log from October 2015, on OS X 10.11 El Capitan. Its man page is dated April 20, 2017.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.unmountassistant.sysagent`.

## launchd jobs

- `com.apple.unmountassistant.sysagent` (daemon): `/System/Library/LaunchDaemons/com.apple.unmountassistant.sysagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Why can't I eject the destination volume after the backup task has completed?](https://bombich.com/kb/ccc5/why-cant-i-eject-destination-volume-after-backup-task-has-completed) (bombich.com, 2021-04-21): Steps to find the blocking process in Console. Covers the parent app, not UASysAgent by name.
2. [UnmountAssistantAgent(8)](https://manp.gs/mac/8/UnmountAssistantAgent) (manp.gs, 2017-04-20): Apple's man page for the parent app, explaining the eject dialog and force option.
3. [Disk not ejecting](https://groups.google.com/d/topic/comp.sys.mac.system/g747zXlE4FM) (groups.google.com, 2015-10-27): Log lines from UASysAgent and UnmountAssistantAgent during a failed backup drive eject.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about UASysAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UASysAgent%3A%20&process=UASysAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UASysAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
