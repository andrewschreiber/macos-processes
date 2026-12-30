---
name: "CMFSyncAgent"
summary: "Keeps the blocked phone numbers and email addresses that Phone, FaceTime and Messages share, and appears to sync them through iCloud."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/CommunicationsFilter.framework/CMFSyncAgent"
kind: agent
launchd_labels: ["com.apple.cmfsyncagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CMFSyncAgent

Keeps the blocked phone numbers and email addresses that Phone, FaceTime and Messages share, and appears to sync them through iCloud.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Blocked Contacts in System Settings, Phone, FaceTime, Messages |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about CMFSyncAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CMFSyncAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CMFSyncAgent%3A%20&process=CMFSyncAgent) |

## What it does

This per-user launchd agent in Apple's private CommunicationsFilter framework has entitlements that include Contacts access. A developer testing macOS 27.0.1 found that it refuses connections from programs without Apple's private entitlement, and Apple does not document it by name.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.cmfsyncagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CommunicationsFilter.framework/CMFSyncAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.1 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Blocked list changes would probably stop syncing between this Mac and other devices on the same Apple Account. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 13, among them private user data (2), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.cmfsyncagent.auth`.
- **Network:** Probably syncs the list through iCloud key-value storage, inferred from its entitlement for that storage and a developer's report of iCloud syncing.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Network and iCloud:** `com.apple.private.dark-wake-network-reachability`

**Other:** `application-identifier`, `com.apple.StatusKit.publish.types`, `com.apple.containermanagerd`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.accounts.allaccounts`, `com.apple.private.security.daemon-container`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.ts.daemon-container`, `com.apple.springboard.CFUserNotification`

</details>

## Files

- `~/Library/Preferences/com.apple.cmfsyncagent.plist`: Holds the blocked list. One developer reports that reading it needs Full Disk Access and that an entry added by editing the file never reached the iPhone. ([source](https://github.com/arraypress/swift-call-log))

## launchd jobs

- `com.apple.cmfsyncagent` (agent): `/System/Library/LaunchAgents/com.apple.cmfsyncagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [swift-call-log: A Mac's call history, read-only](https://github.com/arraypress/swift-call-log) (GitHub, 2026): macOS 27.0.1 tests of how the agent guards the list and why direct file edits do not sync.
2. [Blocked contacts: add the block list revision time](https://github.com/abrignoni/iLEAPP/pull/3413) (GitHub, 2026-12-23): For forensic examiners: what the list's single revision timestamp does and does not show, tested on iPhone images.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss CMFSyncAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about CMFSyncAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CMFSyncAgent%3A%20&process=CMFSyncAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CMFSyncAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/cmfsyncagent.md)
