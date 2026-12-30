---
name: "com.apple.fskit.msdos"
summary: "Apple's FSKit extension that lets macOS read and write FAT-formatted drives and disk images from user space, not the kernel."
summary_basis: reported
path: "/System/Library/ExtensionKit/Extensions/com.apple.fskit.msdos.appex/Contents/MacOS/com.apple.fskit.msdos"
kind: app extension
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.fskit.msdos

Apple's FSKit extension that lets macOS read and write FAT-formatted drives and disk images from user space, not the kernel.

| | |
|---|---|
| Kind | app extension |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | USB drives and memory cards formatted as MS-DOS (FAT), FAT disk images, Disk Utility, Finder |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.fskit.msdos](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.fskit.msdos%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.fskit.msdos%3A%20&process=com.apple.fskit.msdos) |

## What it does

It is a sandboxed app extension with Apple's entitlement for FSKit file system modules. Apple publishes related source code in the msdos\_appex folder of its msdosfs project. The FAT family covers FAT12, FAT16 and FAT32. ExFAT has its own separate Apple extension.

**History.** Apple's macOS Sonoma 14 release notes say user-space services now provide msdos and exfat instead of kernel extensions. The Eclectic Light Company says the change began in Ventura 13.0.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.fskit.msdos"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/com.apple.fskit.msdos.appex/Contents/MacOS/com.apple.fskit.msdos`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- FAT volumes mounted through this extension would probably become unavailable, and unsaved writes could be lost. (inferred)

## Why it gets busy

- Probably large copies, or folders with many files, on a mounted FAT volume. (inferred)

## What it can reach

- **Entitlements:** 5, among them kernel and hardware (2). They show what it may do, not what it does.
- **Network:** No connections are expected; its listed entitlements include no network access.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`, `com.apple.security.temporary-exception.iokit-user-client-class`

**Other:** `com.apple.application-identifier`, `com.apple.developer.fskit.fsmodule`, `com.apple.security.app-sandbox`

</details>

## Management profile keys

- `com.apple.configuration.diskmanagement.settings: Restrictions.ExternalStorage`: Declaration for supervised Macs, macOS 15 or later. The value Disallowed prevents the use of external storage devices. It does not target this process itself. ([source](https://developer.apple.com/documentation/devicemanagement/diskmanagementsettings.md))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Pruebas: fallo de macOS al leer FAT16 (copy fat16 32 1 8)](https://github.com/dsancalm/xfdefrag/pull/3) (github.com, 2026-12): Spanish. Reproduces wrong file contents on FAT12 and FAT16 volumes in macOS 26.7.3 and traces the cause in Apple's source.
2. [FAT32 short name collisions in macOS FSKit can cause file loss on other devices](https://developer.apple.com/forums/thread/864236) (developer.apple.com): Developer report of files copied to FAT32 going missing on other devices, traced to short name allocation, with a proposed fix.
3. [apple-oss-distributions/msdosfs](https://github.com/apple-oss-distributions/msdosfs) (github.com): Apple's msdosfs source, including the extension (msdos\_appex folder), the older kernel extension and the disk tools.
4. [Which local file systems does macOS 26 support?](https://eclecticlight.co/2025/11/18/which-local-file-systems-does-macos-26-support/) (eclecticlight.co, 2025-11-18): Compares FAT with other formats macOS 26 supports, and lists FAT types diskutil can create.
5. [Apple Developer Forums thread 776322 on FSKit sample code](https://developer.apple.com/forums/thread/776322) (developer.apple.com, 2025-03): An Apple engineer relates the published msdos.appex source to the current FSKit API.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss com.apple.fskit.msdos

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.fskit.msdos](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.fskit.msdos%3A%20&process=com.apple.fskit.msdos) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.fskit.msdos%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.fskit.msdos.md)
