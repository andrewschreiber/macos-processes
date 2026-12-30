---
name: "CallHistorySyncHelper"
summary: "Probably syncs this Mac's call history with your other Apple devices through iCloud."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CallHistory.framework/Support/CallHistorySyncHelper"
kind: agent
launchd_labels: ["com.apple.CallHistorySyncHelper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CallHistorySyncHelper

Probably syncs this Mac's call history with your other Apple devices through iCloud.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Phone, FaceTime, Call history (recent calls), iCloud |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about CallHistorySyncHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CallHistorySyncHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CallHistorySyncHelper%3A%20&process=CallHistorySyncHelper) |

## What it does

This per-user launchd agent sits in Apple's private CallHistory framework and has read and write access to call history. Apple documents that Phone and FaceTime call history syncs through iCloud, but no Apple page found names this process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.CallHistorySyncHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CallHistory.framework/Support/CallHistorySyncHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.13 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Call history would probably stop syncing with your other Apple devices. (inferred)

**Supported way to turn it off.** System Settings \> your name \> iCloud \> See All next to Saved to iCloud \> turn off FaceTime (Phone & FaceTime in Apple's iPhone steps). This stops the iCloud sync; no source says the process itself stops.

## Why it gets busy

- On macOS 26.4, one user saw constant CPU use while peopled was also stuck, with repeated checks of the call history database location. ([reported](https://www.insanelymac.com/forum/topic/362626-can-someone-tell-me-what-im-looking-at-please/))
- New calls or changes from other devices on the same Apple Account probably wake it. (inferred)

## What you can do

- If peopled is also busy on macOS 26.4, find a shortcut or automation that reads Contacts, export a copy, then remove it. One user said this ended the load. **Risk:** You lose that automation until you import it again. Cause not confirmed. ([reported](https://www.insanelymac.com/forum/topic/362626-can-someone-tell-me-what-im-looking-at-please/))
- Turn off FaceTime in the Mac's iCloud settings. No source confirms that this ends high CPU use. **Risk:** Call history on this Mac stops syncing with your other devices. ([inferred](https://support.apple.com/en-ie/guide/personal-safety/ipsc169ffeb0/web))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceLiverpool`.
- **Entitlements:** 38, among them private user data (3), protected system storage (1), Network and iCloud (11). They show what it may do, not what it does.
- **Mach services:** `com.apple.CallHistorySyncHelper`, `com.apple.CallHistorySyncHelper.aps`.
- **Network:** Probably connects to iCloud (CloudKit) to sync call records, Apple's push service for change notices, and Apple's device messaging service (IDS), inferred from its entitlements, frameworks and push Mach service.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.CallHistory`

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.aps-environment`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.high-priority`, `com.apple.private.ids.remoteurlconnection`

**Other:** `application-identifier`, `com.apple.CallKit.call-directory`, `com.apple.CommCenter.fine-grained`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.appprotectiond.read.access`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.coreduetd.knowledge`, `com.apple.developer.siri`, `com.apple.duet.activityscheduler.allow`, `com.apple.nano.nanoregistry.generalaccess`, `com.apple.private.CallHistory.read-write`, `com.apple.private.appintents.allowed-bundle-identifiers`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.attribution.implicitly-assumed-identity`, `com.apple.private.corerecents`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.imcore.imremoteurlconnection`, `com.apple.private.suggestions.contacts`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.telephonyutilities.callservicesd`

</details>

## Files

- `~/Library/Application Support/CallHistoryDB/CallHistory.storedata`: The SQLite call history database, which can also hold calls made on an iPhone. The source does not name this process. ([source](https://kb-macfor-io.pages.dev/docs/communication/facetime))
- `~/Library/Application Support/CallHistoryDB/com.apple.callhistory.databaseInfo.plist`: A property list beside the call history database. The source does not describe its contents. ([source](https://kb-macfor-io.pages.dev/docs/communication/facetime))

## launchd jobs

- `com.apple.CallHistorySyncHelper` (agent): `/System/Library/LaunchAgents/com.apple.CallHistorySyncHelper.plist`

## Security history

- [CVE-2025-43357](https://support.apple.com/en-ae/125110), fixed in macOS Tahoe 26: An app may be able to fingerprint the user. Apple names the component Call History, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Can someone tell me what i'm looking at (please)](https://www.insanelymac.com/forum/topic/362626-can-someone-tell-me-what-im-looking-at-please/) (InsanelyMac, 2026-04-09): A user's macOS 26.4 peopled report with a power and stack section for this process and a workaround.

## Not known yet

- Result of removing it
- How to tell normal work from a problem

## Discuss CallHistorySyncHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about CallHistorySyncHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CallHistorySyncHelper%3A%20&process=CallHistorySyncHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CallHistorySyncHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/callhistorysynchelper.md)
