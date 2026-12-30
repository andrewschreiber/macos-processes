---
name: "cameracaptured"
summary: "Probably runs Apple's camera capture pipeline between camera hardware and the apps using it. Apple does not document it."
summary_basis: inferred
path: "/usr/libexec/cameracaptured"
kind: daemon
launchd_labels: ["com.apple.cameracaptured"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# cameracaptured

Probably runs Apple's camera capture pipeline between camera hardware and the apps using it. Apple does not document it.

macOS 14, 15, 26, 27 · Macs and VMs · daemon, runs as \_cmiodalassistants

[Web page with charts](https://usesour.com/docs/macos/cameracaptured)

## Why it gets busy

- Probably an app using the camera, because the daemon appears to handle capture sessions. (inferred)

## Is cameracaptured a virus?

The genuine cameracaptured is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.cameracaptured"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/cameracaptured`.

## Can I disable cameracaptured?

- On a virtualized iPadOS 26.6.2 guest, the first process to touch the AVCapture defaults blocked while the daemon crash-looped. Not confirmed on macOS. ([github.com](https://github.com/Lakr233/vphone-cli/pull/565), reported)
- Camera capture in apps would probably fail or be interrupted. (inferred)

## What does cameracaptured do?

This launchd daemon runs under the role account \_cmiodalassistants, links the CMCapture and CoreMedia frameworks, and has entitlements for camera hardware access, privacy permission (TCC) checks and publishing system status. A daemon with the same name exists on iOS and iPadOS, where public crash reports mention it.

**Starts.** On demand.

**Connected with.** Camera.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events, sending keyboard and mouse events.
- **Entitlements:** 17, among them private user data (2), kernel and hardware (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.cameracaptured`.

<details><summary>All 17 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.check-by-audit-token`

**Kernel and hardware**

- `com.apple.camera.iokit-user-access`
- `com.apple.hid.manager.user-access-privileged`
- `com.apple.pearl.iokit-user-access`
- `com.apple.security.exception.iokit-user-client-class`

**Other**

- `com.apple.TapToRadarKit.service-access`
- `com.apple.ane.autoPrewiringOptOut.allow`
- `com.apple.ane.memoryUnwiringOptOutAccess.allow`
- `com.apple.modelmanager.assertion`
- `com.apple.private.applecamerad.client`
- `com.apple.private.avfoundation.metadata-cameras.allow`
- `com.apple.private.cmio.extension.configuration`
- `com.apple.private.exclaves.conclave-host`
- `com.apple.security.exception.sysctl.read-only`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.systemstatus.publisher.domains`

</details>

## launchd jobs

- `com.apple.cameracaptured` (daemon): `/System/Library/LaunchDaemons/com.apple.cameracaptured.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Skip cameracaptured's GPU prewarm on the paravirtual Metal driver](https://github.com/Lakr233/vphone-cli/pull/565) (GitHub, 2026-10-04): Traces a boot-time crash loop in virtualized iPadOS, not macOS, to the paravirtual Metal driver. Useful for VM builders.
2. [iOS 27 beta 5: cameracaptured repeatedly crashes in BWVISNode with two stabilized front-camera video outputs](https://developer.apple.com/forums/thread/843969) (Apple Developer Forums): A developer's iPhone report that a daemon crash gives the app a media services reset error, with a workaround.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about cameracaptured](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cameracaptured%3A%20&process=cameracaptured) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cameracaptured%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
