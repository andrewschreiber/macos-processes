---
name: "com.apple.FaceTime.FTConversationService"
summary: "Probably a FaceTime helper that manages stored conversation data for the system's calling framework. Undocumented by Apple."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/TelephonyUtilities.framework/XPCServices/com.apple.FaceTime.FTConversationService.xpc/Contents/MacOS/com.apple.FaceTime.FTConversationService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.FaceTime.FTConversationService

Probably a FaceTime helper that manages stored conversation data for the system's calling framework. Undocumented by Apple.

macOS 13 to 27 · Macs and VMs · XPC service, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/com.apple.facetime.ftconversationservice)

## Is com.apple.FaceTime.FTConversationService a virus?

The genuine com.apple.FaceTime.FTConversationService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.FaceTime.FTConversationService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/TelephonyUtilities.framework/XPCServices/com.apple.FaceTime.FTConversationService.xpc/Contents/MacOS/com.apple.FaceTime.FTConversationService`.

## What does com.apple.FaceTime.FTConversationService do?

This XPC service in Apple's private TelephonyUtilities framework has no known launchd job, which fits a helper started on request by another process. Its entitlements, including access to FaceTime's protected storage and encrypted SQLite databases, and its Core Data link suggest it reads or writes a local FaceTime database, but no source found confirms which data it holds.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** FaceTime.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 9, among them protected system storage (2). They show what it may do, not what it does.

<details><summary>All 9 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.AppDataContainers`
- `com.apple.private.security.storage.FaceTime`

**Other**

- `com.apple.private.sqlite.sqlite-encryption`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.ts.mobile-keybag-access`
- `com.apple.security.ts.tmpdir`
- `platform-application`
- `seatbelt-profiles`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about com.apple.FaceTime.FTConversationService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.FaceTime.FTConversationService%3A%20&process=com.apple.FaceTime.FTConversationService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.FaceTime.FTConversationService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
