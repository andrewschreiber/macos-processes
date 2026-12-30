---
name: "IMDPersistenceAgent"
summary: "Handles access to the Messages database, which Messages and its helper processes use to read and store conversations."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/IMDPersistence.framework/XPCServices/IMDPersistenceAgent.xpc/Contents/MacOS/IMDPersistenceAgent"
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

# IMDPersistenceAgent

Handles access to the Messages database, which Messages and its helper processes use to read and store conversations.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Messages, iMessage, Messages in iCloud |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about IMDPersistenceAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IMDPersistenceAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IMDPersistenceAgent%3A%20&process=IMDPersistenceAgent) |

## What it does

This XPC service in Apple's private IMDPersistence framework has entitlements for protected Messages storage, Contacts, Spotlight, notifications and Screen Time. That suggests it also shares message data with those features, but no source found confirms the details.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.imdpersistence.IMDPersistenceAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IMDPersistence.framework/XPCServices/IMDPersistenceAgent.xpc/Contents/MacOS/IMDPersistenceAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.3 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Messages would probably be unable to load or save conversations. (inferred)

**Supported way to turn it off.** Messages \> Settings \> iMessage \> Enable Messages in iCloud. This turns off sync, which is linked to heavy load, but not the process.

## Why it gets busy

- Messages in iCloud is syncing a large history. After upgrading to Sonoma, one user saw this process, imagent and cloudd busy together for a sync of more than a week. ([reported](https://talk.tidbits.com/t/messages-in-the-cloud-eats-my-m1-mbp-sonoma/25444))
- Messages in iCloud is on and the Mac has many messages. A macOS 15.6.1 bug report says the process then writes to chat.db often. ([reported](https://github.com/openclaw/imsg/issues/126))

**Normal or not?** Heavy work after a major macOS update or after turning on Messages in iCloud can be the first sync. Apple says messages may take some time to appear on each device. One user reported more than a week.

## What you can do

- If the load began after an upgrade or after turning on Messages in iCloud, give the sync time to finish. It may take some time for all messages to appear on each device. **Risk:** The load can last for days; one user reported more than a week, and another could not get sync to work. ([reported](https://talk.tidbits.com/t/messages-in-the-cloud-eats-my-m1-mbp-sonoma/25444))
- Turn off Messages in iCloud in the Messages settings, which a Sonoma user said stopped the load. **Risk:** iMessages stop syncing across your devices. ([reported](https://talk.tidbits.com/t/messages-in-the-cloud-eats-my-m1-mbp-sonoma/25444))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, photos.
- **Entitlements:** 50, among them private user data (4), protected system storage (3). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.photos.service.internal.cloud`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.Messages`, `com.apple.private.security.storage.MessagesEscrow`, `com.apple.private.security.storage.MessagesMetaData`

**Other:** `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.Contacts.database-allow`, `com.apple.CoreRoutine.SafetyMonitor`, `com.apple.application-identifier`, `com.apple.businessservicesd.brandLogo`, `com.apple.datadetectors.source-read.user`, `com.apple.developer.hardened-process`, `com.apple.developer.hardened-process.hardened-heap`, `com.apple.developer.usernotifications.communication`, `com.apple.developer.usernotifications.critical-alerts`, `com.apple.developer.usernotifications.time-sensitive`, `com.apple.fileprovider.fetch-url`, `com.apple.fileprovider.share`, `com.apple.peerpayment.all-access`, `com.apple.private.accounts.allaccounts`, `com.apple.private.appintents.allowed-bundle-identifiers`, `com.apple.private.attribution.usage-reporting-only.implicitly-assumed-identity`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-write`, `com.apple.private.biome.writer`, `com.apple.private.communicationsfilter`, `com.apple.private.corerecents`, `com.apple.private.corespotlight.bundleid`, `com.apple.private.corespotlight.internal`, `com.apple.private.dmd.emergency-mode`, `com.apple.private.dmd.policy`, `com.apple.private.feedback.centralized-feedback`, `com.apple.private.lockdownmoded.contact-exemptions.read`, `com.apple.private.news-url-resolution`, `com.apple.private.screen-time`, `com.apple.private.screen-time-settings`, `com.apple.private.sociallayer.collaboration-handshake`, `com.apple.private.sociallayer.highlights`, `com.apple.private.suggestions.messages`, `com.apple.private.ubiquity-additional-kvstore-identifiers`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.spotlight.photos.entitledattributes`, `com.apple.symptom_diagnostics.report`, `com.apple.telephonyutilities.callservicesd`

</details>

## Files

- `~/Library/Messages/chat.db`: The SQLite database of Messages chats. ([source](https://blog.alexbeals.com/posts/macos-broken-messages-notification-badge))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Why my macOS Messages badge lied to me (and the one-line fix)](https://blog.alexbeals.com/posts/macos-broken-messages-notification-badge) (Vox Silva, 2026-04-30): Explains how Messages, imagent and this process divide the work, and traces a wrong unread badge.
2. [Messages in the Cloud eats my M1 MBP (Sonoma)](https://talk.tidbits.com/t/messages-in-the-cloud-eats-my-m1-mbp-sonoma/25444) (TidBITS Talk, 2023-11-17): Users compare long Messages in iCloud syncs after moving to Sonoma, and what they tried.

## Not known yet

- Result of removing it
- What it connects to

## Discuss IMDPersistenceAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about IMDPersistenceAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IMDPersistenceAgent%3A%20&process=IMDPersistenceAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IMDPersistenceAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/imdpersistenceagent.md)
