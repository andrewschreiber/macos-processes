---
name: "FaceTimeNotificationService"
summary: "Helps show FaceTime's incoming call notification, according to one third-party developer project. Apple does not document it."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/FaceTimeNotification.framework/Versions/A/XPCServices/FaceTimeNotificationService.xpc/Contents/MacOS/FaceTimeNotificationService"
kind: XPC service
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# FaceTimeNotificationService

Helps show FaceTime's incoming call notification, according to one third-party developer project. Apple does not document it.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | FaceTime, Incoming call notifications |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about FaceTimeNotificationService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FaceTimeNotificationService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FaceTimeNotificationService%3A%20&process=FaceTimeNotificationService) |

## What it does

This XPC service in Apple's private FaceTimeNotification framework has no launchd job of its own and no entitlements. The facetime-bridge project says that on macOS 26 it hosts the incoming call card with Phone, FaceTimeNotificationExtension and FaceTimeNotificationViewBridgeService, but how they split the work is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.facetime.NotificationService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FaceTimeNotification.framework/Versions/A/XPCServices/FaceTimeNotificationService.xpc/Contents/MacOS/FaceTimeNotificationService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Supported way to turn it off.** System Settings \> Notifications \> FaceTime \> turn off Allow notifications. No source says whether this also stops the process.

## What it can reach

- **Entitlements:** none.

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss FaceTimeNotificationService

Seen it use too much CPU, or know what is missing here? [Open an issue about FaceTimeNotificationService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FaceTimeNotificationService%3A%20&process=FaceTimeNotificationService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FaceTimeNotificationService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/facetimenotificationservice.md)
