---
name: "ControlCenterHelper"
summary: "Probably supports Control Center's Wi-Fi and camera video controls. Apple does not document it."
summary_basis: inferred
path: "/System/Library/CoreServices/ControlCenter.app/Contents/XPCServices/ControlCenterHelper.xpc/Contents/MacOS/ControlCenterHelper"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ControlCenterHelper

Probably supports Control Center's Wi-Fi and camera video controls. Apple does not document it.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/controlcenterhelper)

## Is ControlCenterHelper a virus?

The genuine ControlCenterHelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.controlcenter.helper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ControlCenter.app/Contents/XPCServices/ControlCenterHelper.xpc/Contents/MacOS/ControlCenterHelper`.

## Can I disable ControlCenterHelper?

- Probably joining Wi-Fi networks from Control Center or the Wi-Fi menu, given its private Wi-Fi join entitlements. (inferred)
- Possibly camera previews or video effect choices in Control Center, because the process can receive camera capture frames. (inferred)

## What does ControlCenterHelper do?

This XPC service inside ControlCenter.app is signed as com.apple.controlcenter.helper and links Apple's Wi-Fi, camera, Portrait, Image Playground and photo picker frameworks. No source confirms how it splits work with Control Center.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Control Center, Wi-Fi menu, Camera video effects.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 9, among them private user data (1), security controls (1). They show what it may do, not what it does.

<details><summary>All 9 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.manager.get-identity-for-credential`

**Security controls**

- `com.apple.private.amfi.version-restriction`

**Other**

- `com.apple.private.cmcapture.frame-receiver`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.wifi-ui.join-delegate`
- `com.apple.security.application-groups`
- `com.apple.wifi.priority.id`
- `com.apple.wifi.priority.internal`
- `com.apple.wifi.user_agent_join`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ControlCenterHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ControlCenterHelper%3A%20&process=ControlCenterHelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ControlCenterHelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
