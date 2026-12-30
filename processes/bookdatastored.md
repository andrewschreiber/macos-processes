---
name: "bookdatastored"
summary: "Probably the background agent that stores Apple Books data, such as reading history and collections, and syncs it through iCloud."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/BookDataStore.framework/Support/bookdatastored"
kind: agent
launchd_labels: ["com.apple.bookdatastored"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# bookdatastored

Probably the background agent that stores Apple Books data, such as reading history and collections, and syncs it through iCloud.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/bookdatastored)

## Why it gets busy

- A crash loop on macOS Ventura: one user reported that it could not create a directory, crashed, restarted and tried again. ([developer.apple.com](https://developer.apple.com/forums/thread/718732), reported)
- Probably iCloud sync of Books data, for example after changes on another device. (inferred)

## What you can do

- If Books data does not sync, open System Settings \> your name \> iCloud \> Drive, turn on Sync this Mac, click See All, and turn on Books. **Risk:** Books content syncs through iCloud and uses iCloud storage. ([support.apple.com](https://support.apple.com/en-au/118661), documented)
- In Books \> Settings \> General, select Home and "Collections, bookmarks and highlights". **Risk:** Books content then syncs with your other devices through iCloud. ([support.apple.com](https://support.apple.com/en-au/118661), documented)

## Is bookdatastored a virus?

The genuine bookdatastored is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.bookdatastored"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/BookDataStore.framework/Support/bookdatastored`.

## Can I disable bookdatastored?

- Probably syncing of Books reading history, collections, bookmarks and highlights with other devices. (inferred)

**Supported way to turn it off.** In Books \> Settings \> General, deselect Home and "Collections, bookmarks, and highlights" to stop syncing those items. No source says that this stops the process.

## What does bookdatastored do?

This launchd agent ships in Apple's private BookDataStore framework and offers the Mach service com.apple.iBooks.BookDataStoreService, which other Books components probably use to reach it. It normally runs as the logged-in user, but one macOS 13.0 crash report shows user ID 248, probably a system account.

**Starts.** On demand.

**Connected with.** Apple Books, Books reading history and streaks, Books collections, bookmarks and highlights, iCloud sync for Books.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`, media library, iCloud files.
- **Entitlements:** 25, among them private user data (3), Network and iCloud (10). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.bookdatastored`, `com.apple.iBooks.BookDataStoreService`.
- **Network:** Probably connects to Apple's iCloud (CloudKit) and push notification servers, judging by its entitlements and its com.apple.aps.bookdatastored service.

<details><summary>All 25 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`

**Network and iCloud**

- `com.apple.developer.aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cfnetwork.har-capture-amp`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.network.socket-delegate`

**Other**

- `adi-client`
- `application-identifier`
- `com.apple.CommCenter.fine-grained`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.application-identifier`
- `com.apple.authkit.client.private`
- `com.apple.developer.ubiquity-container-identifiers`
- `com.apple.developer.ubiquity-kvstore-identifier`
- `com.apple.private.applemediaservices`
- `com.apple.private.fpsd.client`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.security.application-groups`

</details>

## Files

- `~/Library/Group Containers/group.com.apple.iBooks/CRDTModelLocalFile/ReadingHistoryModel`: Books reading history, which the author says Books and bookdatastored can keep in memory. ([source](https://dev.to/kaleman15/i-used-ai-to-cheat-my-way-to-a-156-day-reading-streak-1mh4))

## launchd jobs

- `com.apple.bookdatastored` (agent): `/System/Library/LaunchAgents/com.apple.bookdatastored.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [bookdatastored is crashing endless macOS Ventura](https://developer.apple.com/forums/thread/718732) (Apple Developer Forums, 2022): Ventura crash loop report with a backtrace, also seen in the first 13.1 beta.
2. [I used AI to cheat my way to a 156-day reading streak](https://dev.to/kaleman15/i-used-ai-to-cheat-my-way-to-a-156-day-reading-streak-1mh4) (DEV Community, 2026-10-13): Shows where Books keeps reading history and how the running helper affects that file.
3. [bookdatastored crashes when closing simulator](https://developer.apple.com/forums/thread/679369) (Apple Developer Forums, 2021-05): Crash report for the watchOS Simulator's copy, not the macOS one, with no fix.

## What is missing

How to tell normal work from a problem, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about bookdatastored](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=bookdatastored%3A%20&process=bookdatastored) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22bookdatastored%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
