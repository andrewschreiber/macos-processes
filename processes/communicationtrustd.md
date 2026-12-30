---
name: "communicationtrustd"
summary: "Probably keeps the blocked contacts list and tells apps such as Phone and FaceTime whether a caller or sender is blocked."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CommunicationTrust.framework/Support/communicationtrustd"
kind: agent
launchd_labels: ["com.apple.communicationtrustd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# communicationtrustd

Probably keeps the blocked contacts list and tells apps such as Phone and FaceTime whether a caller or sender is blocked.

macOS 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/communicationtrustd)

## Is communicationtrustd a virus?

The genuine communicationtrustd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.communicationtrustd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CommunicationTrust.framework/Support/communicationtrustd`.

## What does communicationtrustd do?

This launchd agent runs as the logged-in user, from Apple's private CommunicationTrust framework, where a third-party scan found a BlockList class that checks whether handles are blocked. Its entitlements cover call history, CallKit call directory extensions, contacts and communication filtering; it also offers a Mach service named for Sensitive Content Analysis history, which no source found explains.

**Starts.** On demand.

**Connected with.** Phone, FaceTime, Blocked Contacts.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.1 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 26, among them private user data (2), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.SensitiveContentAnalysis.analysishistory`, `com.apple.communicationtrustd.service`.

<details><summary>All 26 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.CallHistory`

**Other**

- `application-identifier`
- `com.apple.CallHistory.sync.allow`
- `com.apple.CallKit.call-directory`
- `com.apple.CallKit.call-directory.extension-host`
- `com.apple.application-identifier`
- `com.apple.appprotectiond.read.access`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.coreduetd.knowledge`
- `com.apple.coreduetd.people`
- `com.apple.private.CallHistory.read-write`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.communicationsfilter`
- `com.apple.private.corerecents`
- `com.apple.private.familycircle`
- `com.apple.private.security.daemon-container`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sensitivecontentanalysis.client`
- `com.apple.security.application-groups`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.temporary-exception.files.absolute-path.read-write`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.communicationtrustd` (agent): `/System/Library/LaunchAgents/com.apple.communicationtrustd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Library gap: private CommunicationTrust \[4b1e1ad2\] · Issue \#378](https://github.com/VibeDarling/darling/issues/378) (GitHub, 2026-09-23): Lists the symbols FaceTime and Phone import from this process's framework.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about communicationtrustd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=communicationtrustd%3A%20&process=communicationtrustd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22communicationtrustd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
