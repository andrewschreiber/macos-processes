---
name: "doubleagentd"
summary: "Reads and changes AppleDouble files for the kernel, which hold extended attributes on disks without native support, such as MS-DOS (FAT) and ExFAT."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/DoubleAgent.framework/doubleagentd"
kind: daemon
launchd_labels: ["com.apple.filesystems.doubleagentd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# doubleagentd

Reads and changes AppleDouble files for the kernel, which hold extended attributes on disks without native support, such as MS-DOS (FAT) and ExFAT.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | External drives and memory cards formatted as ExFAT or MS-DOS (FAT), Extended attributes on files |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about doubleagentd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22doubleagentd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=doubleagentd%3A%20&process=doubleagentd) |

## What it does

It parses the files in userspace, as root and without arguments. Apple says users should not launch it manually.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.doubleagentd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/DoubleAgent.framework/doubleagentd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably, extended attributes in AppleDouble files on ExFAT and MS-DOS volumes could not be read or changed normally. (inferred)

## Why it gets busy

- The kernel accesses AppleDouble files with extended attributes, for example on an ExFAT or MS-DOS volume. ([documented](https://keith.github.io/xcode-man-pages/doubleagentd.8.html))
- Probably copying or scanning many files with extended attributes on such a volume, as each can need a request. (inferred)

**Normal or not?** launchd starts it on its own when the kernel needs an AppleDouble file with extended attributes for a base file.

## What you can do

- If Symantec Data Loss Prevention logs duplicate removable storage incidents for this process, add doubleagentD to its application monitoring and whitelist it. Broadcom says DLP 25.1 has a code correction. **Risk:** May reduce what the DLP agent inspects for this process; test that real copies to removable media are still detected. ([reported](https://knowledge.broadcom.com/external/article/395173/duplicate-incidents-being-created-for-re.html), not rechecked)

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.doubleagentd`, `com.apple.doubleagentd.ctl`.

## Files

- `/System/Library/LaunchDaemons/com.apple.doubleagentd.plist`: The launchd job file, per the man page. ([source](https://keith.github.io/xcode-man-pages/doubleagentd.8.html))

## launchd jobs

- `com.apple.filesystems.doubleagentd` (daemon): `/System/Library/LaunchDaemons/com.apple.doubleagentd.plist`

## Security history

- [CVE-2026-43776](https://support.apple.com/en-us/128067), fixed in macOS Tahoe 26.6: Processing a maliciously crafted file may lead to unexpected app termination or arbitrary code execution. Apple names the AppleDouble component, not doubleagentd. Apple names the component AppleDouble, not this process.
- [CVE-2026-84519](https://support.apple.com/en-us/149035), fixed in macOS Golden Gate 27: Mounting a disk image with maliciously crafted files may lead to unexpected system termination. Apple names the AppleDouble component, not doubleagentd. Apple names the component AppleDouble, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Duplicate incidents being created for removeable storage on MacOS](https://knowledge.broadcom.com/external/article/395173/duplicate-incidents-being-created-for-re.html) (Broadcom Knowledge Base): Explains the duplicate removable media events in Symantec DLP, with a workaround and a fixed version.
2. [DOUBLEAGENTD(8)](https://keith.github.io/xcode-man-pages/doubleagentd.8.html) (keith.github.io, 2024-09-24): Web copy of Apple's man page.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss doubleagentd

Seen it use too much CPU, or know what is missing here? [Open an issue about doubleagentd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=doubleagentd%3A%20&process=doubleagentd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22doubleagentd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/doubleagentd.md)
