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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Phone app recent calls, FaceTime recent calls, iCloud sync for Phone & FaceTime |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about callhistoryd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22callhistoryd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=callhistoryd%3A%20&process=callhistoryd) |

## What it does

This launchd agent in Apple's private CallHistory framework runs as the logged-in user and offers two Mach services, com.apple.callhistoryd.service and com.apple.conversation.history. Its exact duties are inferred, as Apple has no man page for it, but its entitlements cover reading and writing call history, contacts access, and call history sync.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.callhistoryd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CallHistory.framework/Support/callhistoryd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the recent calls lists in Phone and FaceTime, which may not load or update. (inferred)

**Supported way to turn it off.** No switch for the process itself is known. Call history sync is in System Settings \> \[your name\] \> iCloud \> See All, under Phone & FaceTime or FaceTime, depending on version. With sync off, calls are stored only on the device.

## What it can reach

- **Entitlements:** 16, among them private user data (1), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.callhistoryd.service`, `com.apple.conversation.history`.
- **Network:** Apple says call history syncs through iCloud when Phone & FaceTime is set up for it. No source found shows whether this process makes those connections itself.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.CallHistory`

**Other:** `application-identifier`, `com.apple.CallHistory.sync.allow`, `com.apple.CallKit.call-directory`, `com.apple.Contacts.database-allow`, `com.apple.application-identifier`, `com.apple.appprotectiond.read.access`, `com.apple.private.CallHistory.read-write`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.ts.tmpdir`

</details>

## Files

- `~/Library/Application Support/CallHistoryDB/CallHistory.storedata`: SQLite database of call times, durations, direction and participants, with -wal and -shm files beside it. The source does not name the process that writes it. ([source](https://kb-macfor-io.pages.dev/docs/communication/facetime))

## launchd jobs

- `com.apple.callhistoryd` (agent): `/System/Library/LaunchAgents/com.apple.callhistoryd.plist`

## Security history

- [CVE-2025-43517](https://support.apple.com/en-us/125886), fixed in macOS Tahoe 26.2: An app may be able to access protected user data. Apple names the component Call History, not this process.
- [CVE-2025-43357](https://support.apple.com/en-us/125110), fixed in macOS Tahoe 26: An app may be able to fingerprint the user. Apple names the component Call History, not this process.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss callhistoryd

Seen it use too much CPU, or know what is missing here? [Open an issue about callhistoryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=callhistoryd%3A%20&process=callhistoryd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22callhistoryd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/callhistoryd.md)
