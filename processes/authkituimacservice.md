---
name: "AuthKitUIMacService"
summary: "Probably shows Apple Account sign-in and verification windows for background processes that have no interface."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AuthKitUI.framework/Versions/A/Resources/AuthKitUIMacService.app/Contents/MacOS/AuthKitUIMacService"
kind: agent
launchd_labels: ["com.apple.ak.auth.authKitUIMacService"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AuthKitUIMacService

Probably shows Apple Account sign-in and verification windows for background processes that have no interface.

macOS 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/authkituimacservice)

## Is AuthKitUIMacService a virus?

The genuine AuthKitUIMacService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.authkit.AuthKitHeadlessUIHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AuthKitUI.framework/Versions/A/Resources/AuthKitUIMacService.app/Contents/MacOS/AuthKitUIMacService`.

## What does AuthKitUIMacService do?

This app bundle in Apple's private AuthKitUI framework links AppKit, has a signing identifier that calls it a headless UI helper, and runs as a launchd agent for the logged-in user, reachable through one Mach service, com.apple.ak.auth.authKitUIMacService. Our searches found no Apple description, so its exact job is not confirmed.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.ak.auth.authKitUIMacService`.

## launchd jobs

- `com.apple.ak.auth.authKitUIMacService` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.ak.auth.authKitUIMacService.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about AuthKitUIMacService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AuthKitUIMacService%3A%20&process=AuthKitUIMacService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AuthKitUIMacService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
