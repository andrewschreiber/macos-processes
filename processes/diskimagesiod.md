---
name: "diskimagesiod"
summary: "Reads and writes attached disk images, such as an opened .dmg file, as part of Apple's DiskImages2 framework."
summary_basis: documented
path: "/usr/libexec/diskimagesiod"
kind: daemon
launchd_labels: ["com.apple.diskimagesiod","com.apple.diskimagesiod.ram","com.apple.diskimagesiod.spb"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# diskimagesiod

Reads and writes attached disk images, such as an opened .dmg file, as part of Apple's DiskImages2 framework.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_diskimagesiod, root |
| Starts | On demand |
| Connected with | Disk images (.dmg, sparse image, sparse bundle), Finder, when it opens a disk image, hdiutil, Time Machine backups stored in a sparse bundle, Xcode simulators |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 27) |
| Discuss | [GitHub issues about diskimagesiod](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diskimagesiod%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diskimagesiod%3A%20&process=diskimagesiod) |

## What it does

Apple's man page says users should not run it manually. launchd defines three jobs for it: two run as the \_diskimagesiod account, and the third (com.apple.diskimagesiod.spb) runs as root.

**History.** Its man page is dated October 8, 2019.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.diskimagesiod"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/diskimagesiod`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Disk images it serves would probably fail to attach, or stop responding if already attached. (inferred)
- Time Machine backups to a sparse bundle would probably fail, because that image must be mounted on the Mac. ([inferred](https://mjtsai.com/blog/2024/10/22/time-machine-in-sequoia/))

## Why it gets busy

- Heavy writes to an attached disk image. In a 2022 test it used multiple cores and as many as 17 threads. ([reported](https://eclecticlight.co/2022/07/07/dismal-write-performance-of-disk-images/))
- Time Machine backups. A macOS 15.5 user backing up to a sparse bundle on a Time Capsule saw over 750% CPU for a while; the cause was not confirmed. ([reported](https://talk.tidbits.com/t/time-machine-and-cpu-cycles/31485))
- Xcode simulators. A developer on macOS 14.5 reported more than 30 processes while running tests on iOS 17 simulators. ([reported](https://developer.apple.com/forums/thread/756767))

## What you can do

- Run "hdiutil info" in Terminal to list the attached disk images that could be behind the activity. **Risk:** None; it only displays information. ([documented](https://keith.github.io/xcode-man-pages/hdiutil.1.html))
- Detach an unneeded image with "hdiutil detach" and its device name. **Risk:** Unmounts the image's volumes; -force ignores open files on them. ([documented](https://keith.github.io/xcode-man-pages/hdiutil.1.html))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 16, among them private user data (1), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.diskimagesiod.cachedelete`, `com.apple.diskimagesiod.xpc`, `com.apple.diskimagesiod.ram.xpc`, `com.apple.diskimagesiod.rootcopy.xpc`, `com.apple.diskimagesiod.spb.xpc`.
- **Network:** Its network client entitlement allows outgoing connections, and it links CFNetwork. No source found says what it connects to.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.diskimages.io-uc`, `com.apple.diskimages.spawner`, `com.apple.private.amber.client`, `com.apple.private.apfs.no-padding`, `com.apple.private.diskarbitrationd.access`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.disk-device-access`, `com.apple.private.vfs.role-account-openfrom`, `com.apple.private.vfs.role-account-unmount`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.sysctl.read-only`, `platform-application`

</details>

## launchd jobs

- `com.apple.diskimagesiod` (daemon): `/System/Library/LaunchDaemons/com.apple.diskimagesiod.plist`
- `com.apple.diskimagesiod.ram` (daemon): `/System/Library/LaunchDaemons/com.apple.diskimagesiod.ram.plist`
- `com.apple.diskimagesiod.spb` (daemon): `/System/Library/LaunchDaemons/com.apple.diskimagesiod.spb.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Dismal write performance of Disk Images](https://eclecticlight.co/2022/07/07/dismal-write-performance-of-disk-images/) (The Eclectic Light Company, 2022-07-07): Measures disk image write speeds and compares threads and CPU use of diskimagesiod and diskimages-helper.
2. [Time Machine and CPU cycles](https://talk.tidbits.com/t/time-machine-and-cpu-cycles/31485) (TidBITS Talk, 2025-07-13): Follows CPU use across several Time Machine backups to a Time Capsule, which posters suspect but do not prove is the cause.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss diskimagesiod

Seen it use too much CPU, or know what is missing here? [Open an issue about diskimagesiod](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diskimagesiod%3A%20&process=diskimagesiod) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diskimagesiod%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/diskimagesiod.md)
