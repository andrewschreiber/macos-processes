---
name: "usbpowerd"
summary: "Detects USB devices that use the Apple Extra Power Protocol and manages it for them."
summary_basis: documented
path: "/usr/libexec/usbpowerd"
kind: daemon
launchd_labels: ["com.apple.usbpowerd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# usbpowerd

Detects USB devices that use the Apple Extra Power Protocol and manages it for them.

macOS 26, 27 · Seen on a Mac, not yet in a VM · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/usbpowerd)

## Is usbpowerd a virus?

The genuine usbpowerd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.usbpowerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/usbpowerd`.

## Can I disable usbpowerd?

- USB devices that rely on the protocol would probably not get extra power from the Mac; no source describes the exact effect. (inferred)

## What does usbpowerd do?

Launchd runs it as root, with no Mach services or entitlements, and it links Apple's IOKit and IOUSBHost frameworks for hardware and USB access. Its one-line man page does not say which devices use the protocol or how much power is involved.

**Starts.** On demand.

**Connected with.** USB devices connected to the Mac.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** none.

## Files

- `/System/Library/LaunchDaemons/com.apple.usbpowerd.plist`: The daemon's launchd job, listed in its man page. ([source](https://keith.github.io/xcode-man-pages/usbpowerd.8.html))
- `/System/Library/Sandbox/Profiles/com.apple.usbpowerd.sb`: The daemon's sandbox profile, listed in its man page. ([source](https://keith.github.io/xcode-man-pages/usbpowerd.8.html))

## launchd jobs

- `com.apple.usbpowerd` (daemon): `/System/Library/LaunchDaemons/com.apple.usbpowerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about usbpowerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usbpowerd%3A%20&process=usbpowerd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usbpowerd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
