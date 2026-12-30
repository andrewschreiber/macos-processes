---
name: "ScreenReaderUIServer"
summary: "Probably handles on-screen interface work for VoiceOver, macOS's built-in screen reader. We found no public description from Apple."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/ScreenReader.framework/Resources/ScreenReaderUIServer.app/Contents/MacOS/ScreenReaderUIServer"
kind: agent
launchd_labels: ["com.apple.ScreenReaderUIServer"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ScreenReaderUIServer

Probably handles on-screen interface work for VoiceOver, macOS's built-in screen reader. We found no public description from Apple.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/screenreaderuiserver)

## Is ScreenReaderUIServer a virus?

The genuine ScreenReaderUIServer is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ScreenReaderUIServer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ScreenReader.framework/Resources/ScreenReaderUIServer.app/Contents/MacOS/ScreenReaderUIServer`.

## Can I disable ScreenReaderUIServer?

- Probably parts of the VoiceOver on-screen interface; no source confirms which. (inferred)

**Supported way to turn it off.** System Settings \> Accessibility \> VoiceOver or Command-F5 turns VoiceOver on or off. It is not confirmed that this process exits when VoiceOver is off.

## What does ScreenReaderUIServer do?

This small app in Apple's private ScreenReader framework is run by launchd as an agent for the logged-in user, and other processes can reach it through a Mach service of the same name. It links AppKit, ScreenReaderCore and shared accessibility UI frameworks, but which windows or panels it draws is not confirmed.

**Starts.** On demand.

**Connected with.** VoiceOver.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 6, among them credentials and keys (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.ScreenReaderUIServer`.

<details><summary>All 6 entitlements</summary>

**Credentials and keys**

- `com.apple.private.applecredentialmanager.allow`
- `com.apple.private.applecredentialmanager.devicerestrictedmode.allow`

**Other**

- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.skylight.unconditional-activation`
- `com.apple.security.application-groups`
- `com.apple.security.exception.shared-preference.read-write`

</details>

## launchd jobs

- `com.apple.ScreenReaderUIServer` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.ScreenReaderUIServer.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ScreenReaderUIServer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenReaderUIServer%3A%20&process=ScreenReaderUIServer) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenReaderUIServer%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
