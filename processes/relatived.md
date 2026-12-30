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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/relatived)

## Is relatived a virus?

The genuine relatived is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.relatived"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/relatived`.

## Can I disable relatived?

- Software that uses the RelativeMotion framework would probably stop getting its high-frequency data. No source lists which features that affects. ([manp.gs](https://manp.gs/mac/8/relatived), inferred)

## What does relatived do?

It runs as root from the launchd job com.apple.relatived, offers four Mach services and links CoreMotion, AVFoundation and Vision. Its entitlements cover motion events from input devices, Bluetooth, audio accessories, location activity and camera capture.

**Starts.** On demand.

**History.** The man page is dated July 24, 2019; no source found gives the first macOS version.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: camera, keyboard and mouse events.
- **Entitlements:** 32, among them private user data (2), kernel and hardware (7). They show what it may do, not what it does.
- **Mach services:** `com.apple.relatived.internal`, `com.apple.relatived.public`, `com.apple.relatived.status`, `com.apple.relatived.tempest`.

<details><summary>All 32 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.check-by-audit-token`

**Kernel and hardware**

- `com.apple.aop.hid-device.user-client`
- `com.apple.hid.manager.user-access-protected`
- `com.apple.hid.system.fast-path-motion-event-privileged`
- `com.apple.hid.system.user-access-fast-path`
- `com.apple.private.hid.client.motion-event-privileged`
- `com.apple.private.hid.client.service-protected`
- `com.apple.security.exception.iokit-user-client-class`

**Other**

- `com.apple.AudioAccessoryServices`
- `com.apple.BluetoothUIService`
- `com.apple.aop.hiddriver.user-client`
- `com.apple.avfoundation.allow-system-wide-context`
- `com.apple.bluetooth.system`
- `com.apple.locationd.accessory-vl`
- `com.apple.locationd.activity`
- `com.apple.locationd.effective_bundle`
- `com.apple.perceptiond.access`
- `com.apple.polaris.client`
- `com.apple.private.attentionawareness`
- `com.apple.private.avfoundation.capture.allow`
- `com.apple.private.avfoundation.capture.nonstandard-client.allow`
- `com.apple.private.avfoundation.metadata-cameras.allow`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.process-info`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.springboard.externaldisplay.displayArrangements`
- `platform-application`

</details>

## launchd jobs

- `com.apple.relatived` (daemon): `/System/Library/LaunchDaemons/com.apple.relatived.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about relatived](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=relatived%3A%20&process=relatived) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22relatived%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
