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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | USB devices connected to the Mac |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about usbpowerd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usbpowerd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usbpowerd%3A%20&process=usbpowerd) |

## What it does

Launchd runs it as root, with no Mach services or entitlements, and it links Apple's IOKit and IOUSBHost frameworks for hardware and USB access. Its one-line man page does not say which devices use the protocol or how much power is involved.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.usbpowerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/usbpowerd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- USB devices that rely on the protocol would probably not get extra power from the Mac; no source describes the exact effect. (inferred)

## What it can reach

- **Entitlements:** none.

## Files

- `/System/Library/LaunchDaemons/com.apple.usbpowerd.plist`: The daemon's launchd job, listed in its man page. ([source](https://keith.github.io/xcode-man-pages/usbpowerd.8.html))
- `/System/Library/Sandbox/Profiles/com.apple.usbpowerd.sb`: The daemon's sandbox profile, listed in its man page. ([source](https://keith.github.io/xcode-man-pages/usbpowerd.8.html))

## launchd jobs

- `com.apple.usbpowerd` (daemon): `/System/Library/LaunchDaemons/com.apple.usbpowerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss usbpowerd

Seen it use too much CPU, or know what is missing here? [Open an issue about usbpowerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usbpowerd%3A%20&process=usbpowerd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usbpowerd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/usbpowerd.md)
