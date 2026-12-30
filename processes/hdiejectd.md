---
name: "hdiejectd"
summary: "Manages attaching and ejecting of disk images. It starts on demand and exits soon after the last image is gone."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/DiskImages.framework/Resources/hdiejectd"
kind: daemon
launchd_labels: ["com.apple.hdiejectd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# hdiejectd

Manages attaching and ejecting of disk images. It starts on demand and exits soon after the last image is gone.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Opening .dmg disk images, Ejecting disk images, hdiutil command |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about hdiejectd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22hdiejectd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=hdiejectd%3A%20&process=hdiejectd) |

## What it does

It is a launchd daemon that runs as root and belongs to Apple's private DiskImages framework. The man page says it has no configuration options and that users should not run it manually.

**History.** A forum user found files named hdiejectd on a Mac in June 2007. A 2011 forensics thread mentions a hdiejectd.log file on Mac OS X 10.6.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.hdiejectd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/DiskImages.framework/Resources/hdiejectd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Mounting disk images can fail, since an Apple engineer says the mounting process must be able to reach hdiejectd's XPC services. ([reported](https://developer.apple.com/forums/thread/655767))

## Why it gets busy

**Normal or not?** It normally runs while a disk image is attached and, per the man page, exits automatically shortly after none remain.

## What you can do

- If it keeps running, an image may still be attached. Run "hdiutil info" in Terminal to list images, then eject unneeded ones. **Risk:** Listing changes nothing. Ejecting makes the image's files unavailable, so save and close them first. ([inferred](https://keith.github.io/xcode-man-pages/hdiutil.1.html))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.system.hdiejectd`, `com.apple.system.hdiejectd.xpc`.

## Files

- `/System/Library/LaunchDaemons/com.apple.hdiejectd.plist`: The launchd job that defines the daemon and its services. ([source](https://developer.apple.com/forums/thread/655767))

## launchd jobs

- `com.apple.hdiejectd` (daemon): `/System/Library/LaunchDaemons/com.apple.hdiejectd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Read from DMG from sandboxed app](https://developer.apple.com/forums/thread/655767) (Apple Developer Forums, 2020-07): An Apple engineer explains why a sandboxed app logs that it cannot start hdiejectd and fails to mount an image.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- What it connects to

## Discuss hdiejectd

Seen it use too much CPU, or know what is missing here? [Open an issue about hdiejectd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=hdiejectd%3A%20&process=hdiejectd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22hdiejectd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/hdiejectd.md)
