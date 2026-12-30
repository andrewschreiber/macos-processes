---
name: "callhistoryd"
summary: "Probably manages the Mac's list of recent phone and FaceTime calls and gives other Apple software access to it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CallHistory.framework/Support/callhistoryd"
kind: agent
launchd_labels: ["com.apple.callhistoryd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# callhistoryd

Probably manages the Mac's list of recent phone and FaceTime calls and gives other Apple software access to it.

macOS 26, 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/callhistoryd)

## Is callhistoryd a virus?

The genuine callhistoryd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.callhistoryd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CallHistory.framework/Support/callhistoryd`.

## Can I disable callhistoryd?

- Probably the recent calls lists in Phone and FaceTime, which may not load or update. (inferred)

**Supported way to turn it off.** No switch for the process itself is known. Call history sync is in System Settings \> \[your name\] \> iCloud \> See All, under Phone & FaceTime or FaceTime, depending on version. With sync off, calls are stored only on the device.

## What does callhistoryd do?

This launchd agent in Apple's private CallHistory framework runs as the logged-in user and offers two Mach services, com.apple.callhistoryd.service and com.apple.conversation.history. Its exact duties are inferred, as Apple has no man page for it, but its entitlements cover reading and writing call history, contacts access, and call history sync.

**Starts.** On demand.

**Connected with.** Phone app recent calls, FaceTime recent calls, iCloud sync for Phone & FaceTime.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 16, among them private user data (1), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.callhistoryd.service`, `com.apple.conversation.history`.
- **Network:** Apple says call history syncs through iCloud when Phone & FaceTime is set up for it. No source found shows whether this process makes those connections itself.

<details><summary>All 16 entitlements</summary>

**Private user data**

- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.CallHistory`

**Other**

- `application-identifier`
- `com.apple.CallHistory.sync.allow`
- `com.apple.CallKit.call-directory`
- `com.apple.Contacts.database-allow`
- `com.apple.application-identifier`
- `com.apple.appprotectiond.read.access`
- `com.apple.private.CallHistory.read-write`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.ts.tmpdir`

</details>

## Files

- `~/Library/Application Support/CallHistoryDB/CallHistory.storedata`: SQLite database of call times, durations, direction and participants, with -wal and -shm files beside it. The source does not name the process that writes it. ([source](https://kb-macfor-io.pages.dev/docs/communication/facetime))

## launchd jobs

- `com.apple.callhistoryd` (agent): `/System/Library/LaunchAgents/com.apple.callhistoryd.plist`

## Security history

- [CVE-2025-43517](https://support.apple.com/en-us/125886), fixed in macOS Tahoe 26.2: An app may be able to access protected user data. Apple names the component Call History, not this process.
- [CVE-2025-43357](https://support.apple.com/en-us/125110), fixed in macOS Tahoe 26: An app may be able to fingerprint the user. Apple names the component Call History, not this process.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, result of removing it, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about callhistoryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=callhistoryd%3A%20&process=callhistoryd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22callhistoryd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
