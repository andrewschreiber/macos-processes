---
name: "diskimages-helper"
summary: "Probably attaches disk images, such as DMG files, for Apple's DiskImages framework, and reads and writes their contents."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/DiskImages.framework/Resources/diskimages-helper"
kind: helper
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# diskimages-helper

Probably attaches disk images, such as DMG files, for Apple's DiskImages framework, and reads and writes their contents.

| | |
|---|---|
| Kind | helper |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Disk images (DMG, sparse image, sparse bundle), hdiutil command |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about diskimages-helper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diskimages-helper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diskimages-helper%3A%20&process=diskimages-helper) |

## What it does

It sits inside DiskImages.framework, which hdiutil uses, but the hdiutil man page does not name its default helper. A second process, diskimagesiod, can also do disk image work, and a 2022 test by The Eclectic Light Company found it unclear how macOS chooses between them.

**History.** The hdiutil man page says attaching with a helper process is again the default as of Mac OS X 10.5, but CVE-2007-0721 already names this process in 10.3.9 and 10.4 through 10.4.8.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.diskimages-helper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/DiskImages.framework/Resources/diskimages-helper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Disk images it serves would probably fail to attach, or their mounted volumes would stop working. (inferred)

## Why it gets busy

- Large writes to a mounted disk image, when it was the most active process listed in a 2022 test. ([reported](https://eclecticlight.co/2022/07/05/why-are-disk-images-so-slow-at-writing/))
- Scripts that mount images and never detach them, which left many helpers on a Mozilla test system. ([reported](https://bugzilla.mozilla.org/show_bug.cgi?id=1114833))

**Normal or not?** Run hdiutil info to list attached images. A helper that remains after its image was unmounted can mean the image was never detached, as Mozilla found in its test scripts.

## What you can do

- Find the image with hdiutil info, then run hdiutil detach with the device name, which the man page says also ends any associated process. **Risk:** Apps lose access to files on the volume. ([documented](https://keith.github.io/xcode-man-pages/hdiutil.1.html))
- If a normal detach fails, close the files on the volume, then use hdiutil detach with -force as a last step. **Risk:** Ignores open files, so unsaved work may be lost. ([documented](https://keith.github.io/xcode-man-pages/hdiutil.1.html))
- End scripts with hdiutil detach, not only an unmount, which stopped the leftover helpers in Mozilla's test system. **Risk:** Later steps probably cannot use the volume, so copy needed files first. ([reported](https://bugzilla.mozilla.org/show_bug.cgi?id=1114833))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyNetworkVolumes`, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 8, among them private user data (2), security controls (1), credentials and keys (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.check-allow-on-responsible-process`

**Security controls:** `com.apple.private.amfi.version-restriction`

**Credentials and keys:** `keychain-access-groups`

**Other:** `com.apple.authorization.extract-password`, `com.apple.private.diskimages.helper`, `com.apple.private.diskimages.kext.user-client-access`, `com.apple.private.vfs.role-account-openfrom`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [CI: macOS DMG packaging keeps hitting hdiutil / diskimages-helper races (verify EAGAIN, eject teardown, create 'Resource busy')](https://github.com/teng-lin/patina-iptv/issues/1244) (github.com, 2026-12-18): Build failures on a macOS 15 runner where the helper still held the image, and the changes tried.
2. [1114833 - \[steeplechase\] Mac leaves hanging diskimages-helper processes](https://bugzilla.mozilla.org/show_bug.cgi?id=1114833) (bugzilla.mozilla.org): Traces leftover helpers to a script that unmounted images without detaching them.
3. [Dismal write performance of Disk Images](https://eclecticlight.co/2022/07/07/dismal-write-performance-of-disk-images/) (eclecticlight.co, 2022-07-07): Compares threads and CPU use of both helpers during write tests.
4. [Why are Disk Images so slow at writing?](https://eclecticlight.co/2022/07/05/why-are-disk-images-so-slow-at-writing/) (eclecticlight.co, 2022-07-05): Measures the helper during writes to encrypted and unencrypted disk images.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss diskimages-helper

Seen it use too much CPU, or know what is missing here? [Open an issue about diskimages-helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diskimages-helper%3A%20&process=diskimages-helper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diskimages-helper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/diskimages-helper.md)
