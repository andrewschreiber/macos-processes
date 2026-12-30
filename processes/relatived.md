---
name: "relatived"
summary: "Relative Motion daemon that supplies high-frequency data to Apple's RelativeMotion framework, started on demand by launchd."
summary_basis: documented
path: "/usr/libexec/relatived"
kind: daemon
launchd_labels: ["com.apple.relatived"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# relatived

Relative Motion daemon that supplies high-frequency data to Apple's RelativeMotion framework, started on demand by launchd.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about relatived](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22relatived%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=relatived%3A%20&process=relatived) |

## What it does

It runs as root from the launchd job com.apple.relatived, offers four Mach services and links CoreMotion, AVFoundation and Vision. Its entitlements cover motion events from input devices, Bluetooth, audio accessories, location activity and camera capture.

**History.** The man page is dated July 24, 2019; no source found gives the first macOS version.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.relatived"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/relatived`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Software that uses the RelativeMotion framework would probably stop getting its high-frequency data. No source lists which features that affects. ([inferred](https://manp.gs/mac/8/relatived))

## What it can reach

- **Privacy:** Apple lets it use without asking you: camera, keyboard and mouse events.
- **Entitlements:** 32, among them private user data (2), kernel and hardware (7). They show what it may do, not what it does.
- **Mach services:** `com.apple.relatived.internal`, `com.apple.relatived.public`, `com.apple.relatived.status`, `com.apple.relatived.tempest`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.check-by-audit-token`

**Kernel and hardware:** `com.apple.aop.hid-device.user-client`, `com.apple.hid.manager.user-access-protected`, `com.apple.hid.system.fast-path-motion-event-privileged`, `com.apple.hid.system.user-access-fast-path`, `com.apple.private.hid.client.motion-event-privileged`, `com.apple.private.hid.client.service-protected`, `com.apple.security.exception.iokit-user-client-class`

**Other:** `com.apple.AudioAccessoryServices`, `com.apple.BluetoothUIService`, `com.apple.aop.hiddriver.user-client`, `com.apple.avfoundation.allow-system-wide-context`, `com.apple.bluetooth.system`, `com.apple.locationd.accessory-vl`, `com.apple.locationd.activity`, `com.apple.locationd.effective_bundle`, `com.apple.perceptiond.access`, `com.apple.polaris.client`, `com.apple.private.attentionawareness`, `com.apple.private.avfoundation.capture.allow`, `com.apple.private.avfoundation.capture.nonstandard-client.allow`, `com.apple.private.avfoundation.metadata-cameras.allow`, `com.apple.private.sandbox.profile:embedded`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.springboard.externaldisplay.displayArrangements`, `platform-application`

</details>

## launchd jobs

- `com.apple.relatived` (daemon): `/System/Library/LaunchDaemons/com.apple.relatived.plist`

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
- Its files on disk

## Discuss relatived

Seen it use too much CPU, or know what is missing here? [Open an issue about relatived](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=relatived%3A%20&process=relatived) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22relatived%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/relatived.md)
