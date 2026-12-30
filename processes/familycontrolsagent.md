---
name: "FamilyControlsAgent"
summary: "Handles app requests for permission to use Apple's Screen Time API and stores the resulting authorization."
summary_basis: documented
path: "/System/Library/Frameworks/FamilyControls.framework/Versions/A/FamilyControlsAgent"
kind: agent
launchd_labels: ["com.apple.FamilyControlsAgent"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# FamilyControlsAgent

Handles app requests for permission to use Apple's Screen Time API and stores the resulting authorization.

macOS 14, 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/familycontrolsagent)

## Why it gets busy

- Probably when an app requests authorization or its status changes. ([developer.apple.com](https://developer.apple.com/tutorials/data/documentation/familycontrols/authorizationcenter.json), inferred)

## Is FamilyControlsAgent a virus?

The genuine FamilyControlsAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.FamilyControlsAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/FamilyControls.framework/Versions/A/FamilyControlsAgent`.

## Can I disable FamilyControlsAgent?

- Screen Time API apps probably cannot get or confirm authorization. (inferred)
- If the sandbox blocks a Mac Catalyst app from reaching this agent, its authorization status stays at not determined. ([developer.apple.com](https://developer.apple.com/forums/thread/814446), reported)

## What does FamilyControlsAgent do?

This launchd agent runs as the logged-in user and ships inside the FamilyControls framework, through which a parent or guardian approves parental control apps for a child in the same Family Sharing group, or device owners approve for themselves. Its entitlements also cover managed settings and usage tracking.

**Starts.** On demand.

**Connected with.** Screen Time, Family Sharing, Third-party parental control apps that use the Screen Time API.

**History.** The man page is dated January 18, 2022. Apple lists the framework for iOS, iPadOS and Mac Catalyst 15.0 and later; iOS 16 added authorization for individual users, not only children.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 31, among them private user data (1), protected system storage (1), Network and iCloud (12). They show what it may do, not what it does.
- **Mach services:** `com.apple.FamilyControlsAgent`, `com.apple.FamilyControlsAgent.private`.
- **Network:** Its entitlements allow outgoing connections, CloudKit, Apple push notifications and Apple's IDS messaging, probably to pass family approvals and settings between devices. No source found confirms the exact traffic.

<details><summary>All 31 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.rootless.storage.remotemanagementd`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-extended-share-access`
- `com.apple.developer.icloud-services`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.urgent-priority`
- `com.apple.private.ids.remoteurlconnection`
- `com.apple.security.network.client`

**Other**

- `application-identifier`
- `com.apple.coreduetd.allow`
- `com.apple.developer.hardened-process`
- `com.apple.developer.team-identifier`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.familycircle`
- `com.apple.private.managed-settings.apply`
- `com.apple.private.managed-settings.effective-read`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.usage-tracking`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.ts.opengl-or-metal`
- `com.apple.security.ts.render-images`
- `com.apple.security.ts.tmpdir`
- `com.apple.springboard.remote-alert`
- `platform-application`

</details>

## launchd jobs

- `com.apple.FamilyControlsAgent` (agent): `/System/Library/LaunchAgents/com.apple.FamilyControlsAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [FamilyControls on Mac Catalyst — can’t authorize due to sandbox; does this make ManagedSettings/DeviceActivity unusable?](https://developer.apple.com/forums/thread/814446) (Apple Developer Forums, 2026-02): Shows the sandbox error a Mac Catalyst app gets when blocked.
2. [FamilyControls on Mac Catalyst](https://developer.apple.com/forums/thread/726766) (Apple Developer Forums): Has a sandbox log line for the blocked lookup and a later service-not-found error.
3. [FamilyControlsAgent crashing in 15.5 and above](https://developer.apple.com/forums/thread/706822) (Apple Developer Forums): 2022 developer report about iOS 15.5, not macOS, blaming authorization failures on this agent crashing.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about FamilyControlsAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FamilyControlsAgent%3A%20&process=FamilyControlsAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FamilyControlsAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
