---
name: "backgroundassets.user"
summary: "Probably the per-user service behind Apple's Background Assets framework, which downloads and updates extra app and game content."
summary_basis: inferred
path: "/usr/libexec/backgroundassets.user"
kind: agent
launchd_labels: ["com.apple.backgroundassets.user"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# backgroundassets.user

Probably the per-user service behind Apple's Background Assets framework, which downloads and updates extra app and game content.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/backgroundassets.user)

## Why it gets busy

- An app that uses Background Assets was just installed or updated, and the system fetches its content before first launch. This process's part is inferred. ([developer.apple.com](https://developer.apple.com/documentation/backgroundassets/configuring-an-unmanaged-background-assets-project.md), inferred)
- The system periodically checks for new content while the app is closed. This process's part is inferred. ([developer.apple.com](https://developer.apple.com/documentation/backgroundassets/configuring-an-unmanaged-background-assets-project.md), inferred)
- An app requests a large asset pack on demand; one developer describes about 6.2 GB, on iOS 27. ([developer.apple.com](https://www.developer.apple.com/forums/tags/background-assets), reported)

## What you can do

- To reduce unwanted downloads, open the App Store app, choose App Store \> Settings, and turn off "Automatically download in-app content". This may help. **Risk:** Apps and games may have to download extra content after opening, delaying some features. ([support.apple.com](https://support.apple.com/en-gb/guide/app-store/mchlp2257/mac), inferred)

## Is backgroundassets.user a virus?

The genuine backgroundassets.user is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.backgroundassets.user"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/backgroundassets.user`.

## Can I disable backgroundassets.user?

- Apps and games that use Background Assets would probably not get extra content or updates to it in the background. ([developer.apple.com](https://developer.apple.com/documentation/backgroundassets.md), inferred)

**Supported way to turn it off.** App Store app \> App Store \> Settings \> Automatically download in-app content. This limits background downloads but does not turn off Background Assets entirely.

## What does backgroundassets.user do?

This launchd agent offers the Mach services com.apple.backgroundassets.user and com.apple.backgroundassets.system, links ManagedBackgroundAssets, ExtensionKit, CloudKit and StreamingExtractor, and has entitlements to launch app extensions, which fits Apple's description of the system running a closed app's downloader extension. It has no man page, and no Apple documentation that we read names it, but developers do on Apple's developer forums.

**Starts.** On demand.

**Connected with.** Extra content for App Store apps and games, Background Assets framework, Apple-hosted asset packs, App Store setting: Automatically download in-app content.

**History.** Apple lists the framework as available from macOS 13; we found no source for when this process first appeared.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 18, among them Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.backgroundassets.system`, `com.apple.backgroundassets.user`.
- **Network:** Not documented for this process. Background Assets content comes from Apple's servers for Apple-hosted packs, or from servers the developer chooses.

<details><summary>All 18 entitlements</summary>

**Network and iCloud**

- `com.apple.developer.icloud-services`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.network.socket-delegate`

**Other**

- `application-identifier`
- `com.apple.CommCenter.fine-grained`
- `com.apple.QuartzCore.secure-mode`
- `com.apple.application-identifier`
- `com.apple.private.MobileContainerManager.otherIdLookup`
- `com.apple.private.STRemoteExtractor.privileged`
- `com.apple.private.appstored`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.nsurlsession.impersonate`
- `com.apple.private.xpc.domain-extension.proxy`
- `com.apple.runningboard.launch_extensions`
- `com.apple.runningboard.process-state`
- `com.apple.runningboard.terminateprocess`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.springboard.CFUserNotification`

</details>

## launchd jobs

- `com.apple.backgroundassets.user` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.backgroundassets.user.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Managed asset pack download fails with \`PipelineNotFound\` at 100 % after the app is backgrounded (iOS 27)](https://developer.apple.com/forums/thread/848686) (Apple Developer Forums, 2026): Developer report on iOS 27 with log details from this process. We read only the forum listing's excerpt.

## What is missing

How to tell normal work from a problem, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about backgroundassets.user](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=backgroundassets.user%3A%20&process=backgroundassets.user) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22backgroundassets.user%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
