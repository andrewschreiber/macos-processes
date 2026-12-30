---
name: "com.apple.fskit.exfat"
summary: "Apple's exFAT file system module, which reads and writes exFAT disks from user space instead of a kernel extension."
summary_basis: reported
path: "/System/Library/ExtensionKit/Extensions/com.apple.fskit.exfat.appex/Contents/MacOS/com.apple.fskit.exfat"
kind: app extension
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.fskit.exfat

Apple's exFAT file system module, which reads and writes exFAT disks from user space instead of a kernel extension.

| | |
|---|---|
| Kind | app extension |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | exFAT USB flash drives, SDXC and SDUC cards, External drives shared with Windows, Disk Utility, Finder |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about com.apple.fskit.exfat](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.fskit.exfat%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.fskit.exfat%3A%20&process=com.apple.fskit.exfat) |

## What it does

This sandboxed app extension has Apple's FSKit file system module entitlement and no launchd job of its own; FSKit connects such modules to Disk Arbitration and the mount command. On macOS 27, a tester found that exFAT mounts also depend on fskitd, fskit\_agent and fskit\_helper.

**History.** Apple's macOS Sonoma 14 release notes, as quoted by The Eclectic Light Company, say exFAT and msdos moved from kernel extensions to user-space services. Apple lists the public FSKit framework as available from macOS 15.4.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.fskit.exfat"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/com.apple.fskit.exfat.appex/Contents/MacOS/com.apple.fskit.exfat`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- exFAT volumes do not mount when these FSKit services are disabled; in a macOS 27.2.1 test, mount failed with "Operation not supported by device". ([reported](https://github.com/OleksandrKrupko/mac-os-debloat/pull/37))
- Open files on a mounted exFAT volume probably become unavailable if this process stops. (inferred)

## Why it gets busy

- Probably reading, writing or mounting an exFAT volume. (inferred)

## What you can do

- If exFAT drives stopped mounting after a debloat script, re-enable fskitd, fskit\_agent or fskit\_helper if disabled, then reboot. Logging out reloads only fskit\_agent. **Risk:** Low; restores Apple's defaults. Save open work before the reboot. ([reported](https://github.com/OleksandrKrupko/mac-os-debloat/pull/37))
- If a drive does not mount, try Disk Utility (reported for APFS drives). **Risk:** Low if you only click Mount; Erase deletes the data. Manual mounting also fails at times, per the same source. ([reported](https://mjtsai.com/blog/2024/04/17/macos-14-sonoma-vs-exfat/))

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.application-identifier`, `com.apple.developer.fskit.fsmodule`, `com.apple.security.app-sandbox`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [fix: take FSKit out of balanced: exFAT/FAT drives don't mount without it (0.14.3)](https://github.com/OleksandrKrupko/mac-os-debloat/pull/37) (GitHub, 2026-12-15): Reproduces the macOS 27 mount failure with FSKit services disabled, and shows the recovery.
2. [How file systems can change in Sequoia with FSKit](https://eclecticlight.co/2024/06/26/how-file-systems-can-change-in-sequoia-with-fskit/) (The Eclectic Light Company, 2024-06-26): Describes the move of secondary file systems to user space and quotes the Sonoma release note.
3. [macOS 14 Sonoma vs. exFAT](https://mjtsai.com/blog/2024/04/17/macos-14-sonoma-vs-exfat/) (Michael Tsai, 2024-04-17): Collects reports of exFAT drives that failed to mount after the Sonoma change, with reader comments.
4. [FSKit](https://developer.apple.com/documentation/fskit.md) (Apple Developer): Apple's description of how file system modules work and connect to the mount command.
5. [Which local file systems does macOS 26 support?](https://eclecticlight.co/2025/11/18/which-local-file-systems-does-macos-26-support/) (The Eclectic Light Company, 2025-11-18): Compares exFAT with other local file systems, including its lack of Trim support in macOS.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss com.apple.fskit.exfat

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.fskit.exfat](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.fskit.exfat%3A%20&process=com.apple.fskit.exfat) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.fskit.exfat%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.fskit.exfat.md)
