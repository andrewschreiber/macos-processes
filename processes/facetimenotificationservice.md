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

macOS 14, 15, 26, 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/facetimenotificationservice)

## Is FaceTimeNotificationService a virus?

The genuine FaceTimeNotificationService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.facetime.NotificationService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FaceTimeNotification.framework/Versions/A/XPCServices/FaceTimeNotificationService.xpc/Contents/MacOS/FaceTimeNotificationService`.

## Can I disable FaceTimeNotificationService?

**Supported way to turn it off.** System Settings \> Notifications \> FaceTime \> turn off Allow notifications. No source says whether this also stops the process.

## What does FaceTimeNotificationService do?

This XPC service in Apple's private FaceTimeNotification framework has no launchd job of its own and no entitlements. The facetime-bridge project says that on macOS 26 it hosts the incoming call card with Phone, FaceTimeNotificationExtension and FaceTimeNotificationViewBridgeService, but how they split the work is not known.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** FaceTime, Incoming call notifications.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** none.

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about FaceTimeNotificationService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FaceTimeNotificationService%3A%20&process=FaceTimeNotificationService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FaceTimeNotificationService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
