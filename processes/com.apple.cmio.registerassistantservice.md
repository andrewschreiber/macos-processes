---
name: "com.apple.cmio.registerassistantservice"
summary: "Launches third-party camera extensions, relays their video to apps, enforces camera permission and reports which app uses which camera."
summary_basis: documented
path: "/System/Library/Frameworks/CoreMediaIO.framework/Versions/A/Resources/com.apple.cmio.registerassistantservice"
kind: daemon
launchd_labels: ["com.apple.cmio.registerassistantservice"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.cmio.registerassistantservice

Launches third-party camera extensions, relays their video to apps, enforces camera permission and reports which app uses which camera.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Virtual cameras and other camera extensions, Camera permission in Privacy & Security, Continuity Camera (iPhone as a webcam), Video apps that use a camera extension |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.cmio.registerassistantservice](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.cmio.registerassistantservice%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.cmio.registerassistantservice%3A%20&process=com.apple.cmio.registerassistantservice) |

## What it does

This root daemon in the Core Media I/O framework finds an extension by its CMIOExtensionMachServiceName and launches it under the role account \_cmiodalassistants. Its man page describes an older job: registering capture plug-ins for the Core Media I/O Device Abstraction Layer (DAL).

**History.** The man page is dated February 20, 2020. Camera extensions, which this service launches, arrived in macOS 12.3 to replace DAL plug-ins. From macOS 14.1, only cameras that use modern system extensions are supported by default.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.cmio.registerassistantservice"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreMediaIO.framework/Versions/A/Resources/com.apple.cmio.registerassistantservice`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.18 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.5 to 2.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.cmio.registerassistantservice`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Camera extensions, including virtual cameras, probably would not launch. ([inferred](https://developer.apple.com/videos/play/wwdc2022/10022/))
- Apps would probably get no video from camera extensions. ([inferred](https://developer.apple.com/videos/play/wwdc2022/10022/))

## Why it gets busy

- An app may be using a camera from a camera extension. ([inferred](https://developer.apple.com/videos/play/wwdc2022/10022/))

## What you can do

- If a camera extension vanishes after an update, run systemextensionsctl list. If old copies show "terminated waiting to uninstall on reboot", reboot; one developer reported that this fixed it on macOS 12.3. **Risk:** Closes open apps. One report from 2022, cause not confirmed. ([reported](https://developer.apple.com/forums/thread/702066), not rechecked)
- If a camera stopped appearing after macOS 14.1, ask its maker for a version with a modern system extension. **Risk:** Older devices may have no update. Apple's Recovery command for legacy plug-ins stops the menu bar camera indicator from showing for those cameras. ([documented](https://support.apple.com/en-gw/108387))

## What it can reach

- **Entitlements:** 11, among them private user data (2), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.cmio.registerassistantservice`, `com.apple.cmio.registerassistantservice.system-extensions`, `com.apple.cmio.registerassistantservice.usernotification`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.check-by-audit-token`, `com.apple.private.tcc.manager.get-identity-for-credential`

**Protected system storage:** `com.apple.private.security.storage.secure-control-center-preferences`

**Other:** `com.apple.private.cmcapture.frame-sender-server-broker`, `com.apple.private.cmio.proxy-extension-manager`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.system-extensions.extension-point`, `com.apple.private.xpc.launchd.enable-disable-system-services`, `com.apple.private.xpc.launchd.job-manager`, `com.apple.security.application-groups`, `com.apple.systemstatus.publisher.domains`

</details>

## launchd jobs

- `com.apple.cmio.registerassistantservice` (daemon): `/System/Library/LaunchDaemons/com.apple.cmio.registerassistantservice.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macos-continuity-camera-fix](https://github.com/Matata-lol/macos-continuity-camera-fix) (GitHub): Ties a missing iPhone camera to an undocumented preference in this service's domain. Unofficial, experimental tool that changes system preferences.
2. [CoreMediaIO Virtual Camera Extension stopped working in 12.3 RC](https://developer.apple.com/forums/thread/702066) (Apple Developer Forums, 2022-03): Shows the log error when launchd refuses an extension, and the reboot that cleared it.
3. [Create camera extensions with Core Media IO](https://developer.apple.com/videos/play/wwdc2022/10022/) (Apple Developer (WWDC22), 2022): Apple explains how the service launches extensions, handles consent and attributes camera use.
4. [\[macOS\] Remove irrelevant global-name rule in WebContent sandbox](https://bugs.webkit.org/show_bug.cgi?id=207659) (WebKit Bugzilla, 2020-02-12): Explains why a WebKit sandbox rule naming this service had no effect in 2020.

## Not known yet

- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss com.apple.cmio.registerassistantservice

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.cmio.registerassistantservice](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.cmio.registerassistantservice%3A%20&process=com.apple.cmio.registerassistantservice) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.cmio.registerassistantservice%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.cmio.registerassistantservice.md)
