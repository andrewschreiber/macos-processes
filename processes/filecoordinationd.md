---
name: "filecoordinationd"
summary: "Coordinates file access between processes, so that two do not act on the same file at once. Serves Foundation's NSFileCoordinator class."
summary_basis: documented
path: "/usr/sbin/filecoordinationd"
kind: daemon
launchd_labels: ["com.apple.FileCoordination"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# filecoordinationd

Coordinates file access between processes, so that two do not act on the same file at once. Serves Foundation's NSFileCoordinator class.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Apps that open and save shared documents, iCloud Drive, Third-party cloud storage in Finder |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about filecoordinationd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22filecoordinationd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=filecoordinationd%3A%20&process=filecoordinationd) |

## What it does

launchd runs it as root, system-wide; it messages registered file presenters (objects in other processes that asked to be told about a file), and the coordinated action runs after they respond. Its launchd job also offers a service named com.apple.ProgressReporting, and its entitlements cover iCloud Drive storage (Mobile Documents) and files whose contents are not on the disk (dataless files).

**History.** Apple's File System Programming Guide says macOS 10.7 and later support file coordinators. The man page is dated March 15, 2011.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.filecoordinationd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/filecoordinationd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.3 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 35 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps that use NSFileCoordinator would probably stall or get errors opening, saving or moving files. (inferred)
- File presenters would probably not hear about other processes' changes to their files. (inferred)

## What you can do

- If Empty Trash hangs, run "sudo lsof \| grep Trash" in Terminal to see which process holds the item open. One user found filecoordinationd holding a Photos library. **Risk:** Only lists open files; does not fix the hang. ([reported](https://magnusviri.com/how-to-fix-macos-finder-empty-trash-hang))
- For developers: if an app hangs moving a file to the Trash, do not wrap FileManager.trashItem in an NSFileCoordinator block. One developer reported this deadlock on macOS Catalina, but not on Mojave. **Risk:** Other processes may not be told about the move. ([reported](https://developer.apple.com/forums/thread/128381))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 9, among them private user data (1), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.FileCoordination`, `com.apple.FileCoordination.kernel.ipc`, `com.apple.ProgressReporting`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.MobileDocuments`

**Other:** `com.apple.private.MobileContainerManager.otherIdLookup`, `com.apple.private.security.datavault.controller`, `com.apple.private.vfs.dataless-manipulation`, `com.apple.private.vfs.dataless-resolver`, `com.apple.private.vfs.support-long-paths`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`

</details>

## launchd jobs

- `com.apple.FileCoordination` (daemon): `/System/Library/LaunchDaemons/com.apple.FileCoordination.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [How to Fix macOS Finder Empty Trash Hang](https://magnusviri.com/how-to-fix-macos-finder-empty-trash-hang) (magnusviri.com, 2025-02-14): lsof shows the daemon holding a Photos library in the Trash on macOS 13.
2. [FileManager.trashItem deadlock inside NSFileCoordinator](https://developer.apple.com/forums/thread/128381) (developer.apple.com, 2020-01): Developers describe the Catalina deadlock, with a stack trace and a workaround.
3. [File System Programming Guide: File Coordinators and File Presenters](https://developer.apple.com/library/archive/documentation/FileManagement/Conceptual/FileSystemProgrammingGuide/FileCoordinators/FileCoordinators.html) (developer.apple.com): Apple's explanation of coordinators and presenters.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss filecoordinationd

Seen it use too much CPU, or know what is missing here? [Open an issue about filecoordinationd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=filecoordinationd%3A%20&process=filecoordinationd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22filecoordinationd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/filecoordinationd.md)
