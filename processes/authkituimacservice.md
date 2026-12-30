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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about AuthKitUIMacService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AuthKitUIMacService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AuthKitUIMacService%3A%20&process=AuthKitUIMacService) |

## What it does

This app bundle in Apple's private AuthKitUI framework links AppKit, has a signing identifier that calls it a headless UI helper, and runs as a launchd agent for the logged-in user, reachable through one Mach service, com.apple.ak.auth.authKitUIMacService. Our searches found no Apple description, so its exact job is not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.authkit.AuthKitHeadlessUIHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AuthKitUI.framework/Versions/A/Resources/AuthKitUIMacService.app/Contents/MacOS/AuthKitUIMacService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.ak.auth.authKitUIMacService`.

## launchd jobs

- `com.apple.ak.auth.authKitUIMacService` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.ak.auth.authKitUIMacService.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss AuthKitUIMacService

Seen it use too much CPU, or know what is missing here? [Open an issue about AuthKitUIMacService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AuthKitUIMacService%3A%20&process=AuthKitUIMacService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AuthKitUIMacService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/authkituimacservice.md)
