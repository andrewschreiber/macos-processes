---
name: "fseventsd"
summary: "Records file and folder changes on each volume and notifies apps that watch them, as part of File System Events (FSEvents)."
summary_basis: documented
path: "/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/FSEvents.framework/Versions/A/Support/fseventsd"
kind: daemon
launchd_labels: ["com.apple.fseventsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# fseventsd

Records file and folder changes on each volume and notifies apps that watch them, as part of File System Events (FSEvents).

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Kept running by launchd |
| Connected with | Time Machine, Spotlight, Developer tools that watch folders for changes |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about fseventsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fseventsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fseventsd%3A%20&process=fseventsd) |

## What it does

It filters raw events from the kernel, merges repeated changes in the same folder, and keeps a history on disk, so an app can learn what changed while it was not running. launchd starts it as root at load and keeps it alive.

**History.** Apple's guide says the API is available in OS X 10.5 and later.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.fseventsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/FSEvents.framework/Versions/A/Support/fseventsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.6 MB |
| CPU time, idle desktop | 0.25 s in 30 minutes, 3.52 s in the first hour after startup |
| Wakeups, idle desktop | 1526 in 30 minutes |
| Memory, login screen | 2.5 to 2.8 MB (4 runs) |
| CPU time, minimal VM image | 27.83 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps that registered for file system events may stop getting notifications. ([inferred](https://developer.apple.com/library/archive/documentation/Darwin/Conceptual/FSEvents_ProgGuide/TechnologyOverview/TechnologyOverview.html))
- Time Machine falls back to a slower deep event scan when the event database is missing or incomplete. ([reported](https://eclecticlight.co/2017/09/12/watching-macos-file-systems-fsevents-and-volume-journals))
- Spotlight may miss file changes, because it uses these events to update its index. ([inferred](https://eclecticlight.co/2017/09/12/watching-macos-file-systems-fsevents-and-volume-journals))

**Supported way to turn it off.** No system-wide switch found. Apple's archived guide turns off event storage for one volume with an empty file named no\_log in its top-level .fseventsd folder, but a developer reports that this no longer works on macOS 15.5 with APFS.

## Why it gets busy

- Massive Bazel build trees: developers report memory growth and slow notifications on macOS 26.7.1. The cause is not confirmed. ([reported](https://developer.apple.com/forums/thread/849819), not rechecked)
- Builds that create many symbolic links, which a developer suspected after significant CPU use during a Bazel build. ([reported](https://developer.apple.com/forums/thread/785955))
- Probably any job that changes a great many files in a short time. (inferred)

**Normal or not?** The real process runs as root from the FSEvents framework inside /System/Library. Elastic found malware at the hidden path /Users/Shared/.fseventsd, which is not Apple's daemon.

## What you can do

- If its memory has grown very large, run: sudo killall fseventsd. launchd restarts it. One user reported a drop from 93 GB to about 9 MB. **Risk:** The growth can return. Apps may miss file changes, and Time Machine may need a slower scan. ([reported](https://developer.apple.com/forums/thread/849819), not rechecked)
- For very large build trees, try a separate APFS volume, as suggested in the developer thread. **Risk:** Build paths change, and it may not help: a later poster said it did not stop the memory growth. ([reported](https://developer.apple.com/forums/thread/849819), not rechecked)

## What it can reach

- **Entitlements:** 8, among them protected system storage (3), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.FSEvents`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.SystemPolicyAllFiles`, `com.apple.rootless.datavault.metadata`, `com.apple.rootless.storage.SystemPolicyAllFiles`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.private.security.disk-device-access`, `com.apple.private.security.storage-exempt.heritable`, `com.apple.private.vfs.filesec-access`, `com.apple.private.vfs.fsevents-activity-watcher`

</details>

## Files

- `/.fseventsd`: Gzip-compressed event history at the top level of each volume, readable only by root. Apple warns that the format may change at any time. ([source](https://developer.apple.com/library/archive/documentation/Darwin/Conceptual/FSEvents_ProgGuide/FileSystemEventSecurity/FileSystemEventSecurity.html))
- `/Volumes/MyDisk/.fseventsd/no_log`: Example path from Apple's guide. This empty file asks the system not to store that volume's events. ([source](https://developer.apple.com/library/archive/documentation/Darwin/Conceptual/FSEvents_ProgGuide/FileSystemEventSecurity/FileSystemEventSecurity.html))

## launchd jobs

- `com.apple.fseventsd` (daemon): `/System/Library/LaunchDaemons/com.apple.fseventsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [fseventsd cleanup cursor exhaustion and notification stalls on macOS 26.7.1](https://developer.apple.com/forums/thread/849819) (Apple Developer Forums): Analyzes memory growth and slow notifications in detail, with reports from several users. The cause is still a hypothesis.
2. [macOS FSEventStream limits](https://gist.github.com/davidfirst/713e33812617bcbd0b01e3d1b592fbd7) (GitHub Gist, 2026-03-13): Tests the limits on watching clients, 512 per process and 1024 for the system, with log messages.
3. [Using OS X FSEvents to Discover Deleted Malicious Artifacts](https://www.crowdstrike.com/en-us/blog/using-os-x-fsevents-discover-deleted-malicious-artifact/) (CrowdStrike): Shows defenders what the event logs hold and lack, and how long they last.
4. [Watching macOS file systems: FSEvents and volume journals](https://eclecticlight.co/2017/09/12/watching-macos-file-systems-fsevents-and-volume-journals) (The Eclectic Light Company, 2017-09-12): Explains the event database, Time Machine's use of it, deep scans, and how Spotlight watches for changes.
5. [Constructing a filesystem sandbox, how to disable file events](https://developer.apple.com/forums/thread/785955) (Apple Developer Forums): A developer reports CPU use during builds and the no\_log failure on macOS 15.5.

## Not known yet

- Result of removing it
- What it connects to

## Discuss fseventsd

Seen it use too much CPU, or know what is missing here? [Open an issue about fseventsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fseventsd%3A%20&process=fseventsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fseventsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/fseventsd.md)
