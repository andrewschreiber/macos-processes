---
name: "recentsd"
summary: "Remembers recently used email addresses, phone numbers and locations so Mail, Messages and other apps can offer them again."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CoreRecents.framework/Versions/A/Support/recentsd"
kind: agent
launchd_labels: ["com.apple.recentsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# recentsd

Remembers recently used email addresses, phone numbers and locations so Mail, Messages and other apps can offer them again.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Mail: Previous Recipients and address suggestions, Messages, iCloud Contacts, which shares the Previous Recipients list |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about recentsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22recentsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=recentsd%3A%20&process=recentsd) |

## What it does

The addresses do not have to be in your contacts. The process is a sandboxed launchd agent that runs as the logged-in user, and it belongs to the private CoreRecents framework. In Mail, the matching list appears under Window \> Previous Recipients. Its iCloud key-value store entitlements fit with Apple's statement that this list is shared between devices.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.corerecents.recentsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreRecents.framework/Versions/A/Support/recentsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Mail, Messages and other apps would probably stop remembering recent addresses and phone numbers not in your contacts. (inferred)

## Why it gets busy

- One user of macOS Sierra 10.12.3 saw 96% CPU and 3.63 GB of memory. We found no confirmed cause and no similar reports for recent macOS versions. ([reported](https://web.archive.org/web/20261119092618/https://discussions.apple.com/thread/7851905), not rechecked)

## What you can do

- If Mail suggests an old or wrong address, choose Window \> Previous Recipients in Mail, select it and click Remove From List. **Risk:** Mail stops suggesting the address, possibly on your other devices too if Contacts is on in iCloud. ([documented](https://support.apple.com/en-eg/guide/mail/mlhlp1113))

## What it can reach

- **Entitlements:** 7, among them private user data (2), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.corerecents.recentsd`.
- **Network:** Apple says Previous Recipients is shared between devices on the same Apple Account when Contacts is on in iCloud settings. With Contacts off, a developer who sent mail still saw cloudd and nsurlsessiond, not recentsd, connect to gateway.icloud.com, and concluded that Mail was trying to sync the list.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow.overridable`, `com.apple.security.personal-information.calendars`

**Protected system storage:** `com.apple.private.security.storage.Recents`

**Other:** `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.private.accounts.allaccounts`, `com.apple.private.ubiquity-additional-kvstore-identifiers`, `com.apple.security.app-sandbox`

</details>

## Files

- `~/Library/Containers/com.apple.corerecents.recentsd/Data/Library/Recents/`: SQLite database of Mail's previous recipient addresses, which are personal data. ([source](https://lapcatsoftware.com/articles/2026/8/2.html))
- `~/Library/Containers/com.apple.corerecents.recentsd/Data/Library/SyncedPreferences/`: iCloud sync state for the recents of Mail, Calendar, FaceTime and others. A developer found no apparent personal data here. ([source](https://lapcatsoftware.com/articles/2026/8/2.html))

## launchd jobs

- `com.apple.recentsd` (agent): `/System/Library/LaunchAgents/com.apple.recentsd.plist`

## Security history

- [CVE-2023-42823](https://support.apple.com/en-us/HT213984), fixed in macOS Sonoma 14.1: An app may be able to access user-sensitive data. Apple resolved it by sanitizing logging. Apple names the component Core Recents, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Mail User Guide: Previous Recipients](https://support.apple.com/en-eg/guide/mail/mlhlp1113) (support.apple.com): Apple's steps for removing addresses, and when the list is shared between devices.
2. [Why does Mail app contact iCloud when sending a non-iCloud email?](https://lapcatsoftware.com/articles/2026/8/2.html) (lapcatsoftware.com, 2026-08-03): Traces iCloud connections after sending mail to the Previous Recipients list, with captured requests and logs.
3. [Previous recipients in mail](https://www.mac-forums.com/threads/previous-recipients-in-mail.380243/) (mac-forums.com, 2026-03-24): Shows how two people sharing one iCloud account get one list, with no confirmed way to stop only that sync.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem

## Discuss recentsd

Seen it use too much CPU, or know what is missing here? [Open an issue about recentsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=recentsd%3A%20&process=recentsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22recentsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/recentsd.md)
