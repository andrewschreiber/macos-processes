---
name: "com.apple.Safari.History"
summary: "Probably manages the logged-in user's Safari history and syncs it with other Apple devices through iCloud."
summary_basis: inferred
path: "/System/Cryptexes/App/usr/libexec/com.apple.Safari.History"
kind: agent
launchd_labels: ["com.apple.Safari.History"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.Safari.History

Probably manages the logged-in user's Safari history and syncs it with other Apple devices through iCloud.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Safari browsing history, Clear History in Safari, iCloud sync for Safari |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.Safari.History](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Safari.History%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Safari.History%3A%20&process=com.apple.Safari.History) |

## What it does

This launchd agent offers a history service and a cloud history push service to other processes. Apple has no man page for it, and this research found no Apple page that describes it.

**History.** User reports about its memory use date back at least to OS X El Capitan.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Safari.History"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Cryptexes/App/usr/libexec/com.apple.Safari.History`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Safari may show empty or outdated history and may not save new visits. (inferred)
- History may not sync with other devices that use iCloud for Safari. (inferred)

**Supported way to turn it off.** To stop iCloud sync for Safari on macOS 15 or later, but not local history: System Settings \> Apple Account \> iCloud \> Saved to iCloud \> See All \> Safari.

## Why it gets busy

- Safari's iCloud sync, according to a user with Safari 17.1 on macOS 13.6.1 who saw memory and CPU saturated. Other users dispute that it is the usual cause. ([reported](https://web.archive.org/web/20261116230629/https://discussions.apple.com/thread/255247964), not rechecked)
- Opening Safari 18.2 on macOS 15.2, even with no tabs. One user saw memory climb from about 15 GB to over 60 GB and suspected the 1Password extension without proof. ([reported](https://web.archive.org/web/20261114185631/https://discussions.apple.com/thread/255919479), not rechecked)
- A large history database, which needs more processing as it grows, according to a forum user. ([reported](https://web.archive.org/web/20261116224432/https://discussions.apple.com/thread/251212116), not rechecked)

## What you can do

- Turn Safari off in iCloud settings, which some users say ended the problem. **Risk:** Safari history, bookmarks, Reading List, Tab Groups and other data stop syncing on this Mac. ([reported](https://web.archive.org/web/20261116230629/https://discussions.apple.com/thread/255247964), not rechecked)
- Quit Safari, then move the files that start with History from ~/Library/Safari to a backup folder; Safari creates new ones. This helped some users, but not the one with Safari 18.2. **Risk:** Local history is lost from Safari unless iCloud restores it. Keep the moved files until you are sure. ([reported](https://web.archive.org/web/20261116224432/https://discussions.apple.com/thread/251212116), not rechecked)
- Reinstall the 1Password extension for Safari if you use it. After one user did this and also reinstalled macOS 15.2, memory stayed under 10 MB. **Risk:** No password filling in Safari until the extension is back. The user could not prove it was the cause. ([reported](https://web.archive.org/web/20261114185631/https://discussions.apple.com/thread/255919479), not rechecked)

## What it can reach

- **Entitlements:** 19, among them protected system storage (1), credentials and keys (1), Network and iCloud (9). They show what it may do, not what it does.
- **Mach services:** `com.apple.Safari.History.Service`, `com.apple.SafariCloudHistoryPushAgent`, `com.apple.aps.SafariCloudHistoryPushAgent`.
- **Network:** Entitlements and Mach services point to iCloud (CloudKit) for sync and Apple's push service for change notices. Apple says Safari history in iCloud is end-to-end encrypted.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Safari`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`

**Other:** `com.apple.application-identifier`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.accounts.allaccounts`, `com.apple.private.appintents.allowed-bundle-identifiers`, `com.apple.private.safari.can-query-completion-list`, `com.apple.private.safari.can-use-history-push-agent`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.symptom_diagnostics.report`

</details>

## Files

- `~/Library/Safari/History.db`: SQLite database of visited pages. That this process manages it is an inference. ([source](https://kb-macfor-io.pages.dev/docs/browsers/safari/history))
- `~/Library/Safari/History.db-wal`: Write-ahead log, which can hold recent visits not yet in the main database. ([source](https://kb-macfor-io.pages.dev/docs/browsers/safari/history))
- `~/Library/Safari/History.db-shm`: Shared memory file. Examiners should collect all three files together. ([source](https://kb-macfor-io.pages.dev/docs/browsers/safari/history))

## Management profile keys

- `allowSafariHistoryClearing`: If false, users cannot clear Safari history. Apple's schema lists it for macOS 26.0 and later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.Safari.History` (agent): `/System/Library/LaunchAgents/com.apple.Safari.History.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Safari v18.2 History Memory Problem](https://web.archive.org/web/20261114185631/https://discussions.apple.com/thread/255919479) (Apple Community, archived copy): One user's M4 Mac mini tests: Safe Mode, database removal and extension reinstall.
2. [Le processus com.apple.Safari.History sat…](https://web.archive.org/web/20261116230629/https://discussions.apple.com/thread/255247964) (Apple Community, archived copy): French report from macOS 13.6.1 linking the load to Safari's iCloud sync.
3. [com.apple.Safari.History CPU Usage](https://web.archive.org/web/20261116224432/https://discussions.apple.com/thread/251212116) (Apple Community, archived copy): Long thread on high CPU use, with the workaround of moving the history files.
4. [com.apple.Safari.History using large amounts of my CPU](https://web.archive.org/web/20261118100909/https://discussions.apple.com/thread/252521527) (Apple Community, archived copy): More reports of high CPU use.
5. [Safari history](https://kb-macfor-io.pages.dev/docs/browsers/safari/history) (macfor knowledge base): Describes database tables and deletion records for examiners, without naming this process.

## Not known yet

- Result of removing it
- How to tell normal work from a problem

## Discuss com.apple.Safari.History

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.Safari.History](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Safari.History%3A%20&process=com.apple.Safari.History) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Safari.History%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.safari.history.md)
