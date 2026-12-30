---
name: "imagent"
summary: "Background agent for Messages that receives iMessages, hands them off for safe parsing and storage, and sends delivery receipts."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/IMCore.framework/imagent.app/Contents/MacOS/imagent"
kind: agent
launchd_labels: ["com.apple.imagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# imagent

Background agent for Messages that receives iMessages, hands them off for safe parsing and storage, and sends delivery receipts.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/imagent)

## Why is imagent using so much CPU?

- Messages in iCloud sync. A High Sierra user saw 200% CPU until turning it off; with it on again, the load returned after a restart. ([forums.developer.apple.com](https://forums.developer.apple.com/forums/thread/81076), reported)
- Messages stuck on "Syncing with iCloud" after an upgrade to macOS 26. One user saw high imagent CPU use at the same time. ([discussions-cn-prz.apple.com](https://web.archive.org/web/20261119144216/https://discussions.apple.com/thread/256150161), reported, not rechecked)

## What you can do

- If imagent uses a lot of CPU, turn off Messages in iCloud in the Messages settings. In a 2017 thread, one user said leaving it off seemed to work; another turned it back on, and the load returned after a restart. **Risk:** Messages on this Mac stop syncing through iCloud. ([forums.developer.apple.com](https://forums.developer.apple.com/forums/thread/81076), reported)
- If you do not use Messages on this Mac, click Sign Out in Messages \> Settings \> iMessage. Apple documents this for stopping messages on a Mac, not as a CPU fix. **Risk:** This Mac stops receiving messages for that account. ([support.apple.com](https://support.apple.com/guide/personal-safety/ipsdccb7919d/web), documented)

## Is imagent a virus?

The genuine imagent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.imagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IMCore.framework/imagent.app/Contents/MacOS/imagent`.

## Can I disable imagent?

- Incoming iMessages would probably not arrive on this Mac. ([projectzero.google](https://projectzero.google/2021/01/a-look-at-imessage-in-ios-14.html), inferred)
- Senders would probably get no delivery receipt from this Mac. ([projectzero.google](https://projectzero.google/2021/01/a-look-at-imessage-in-ios-14.html), inferred)

**Supported way to turn it off.** Messages \> Settings \> iMessage \> Sign Out turns off iMessage on this Mac, but no source says it stops imagent.

## What does imagent do?

Google Project Zero traced an incoming iMessage, mostly on macOS 11.1: apsd passes it to identityservicesd for decryption, then to imagent, which leaves most parsing to the sandboxed BlastDoor service. IMTransferAgent downloads attachments, and IMDPersistenceAgent writes the message to the database.

**Starts.** Restarted under conditions.

**Connected with.** Messages, iMessage, Messages in iCloud.

**History.** In January 2021, Project Zero reported that iOS 14 and macOS 11 moved message parsing from imagent to the new BlastDoor service, and that launchd began delaying imagent restarts after repeated crashes.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 9.5 MB |
| CPU time, idle desktop | 0.04 s in 30 minutes, 0.63 s in the first hour after startup |
| Wakeups, idle desktop | 226 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `com.apple.SocialLayer`, `kTCCServiceLiverpool`, media library, photos.
- **Entitlements:** 126, among them private user data (6), protected system storage (4), credentials and keys (2), kernel and hardware (1), Network and iCloud (22). They show what it may do, not what it does.
- **Mach services:** 9, for example `com.apple.aps.imagent`, `com.apple.corespotlight.daemon.messages`, `com.apple.imagent.EnhancedLinkSecurityStore`.
- **Network:** Apple lists TCP ports 80, 443 and 5223 for the iMessage service as a whole, not this process alone.

<details><summary>All 126 entitlements</summary>

**Private user data**

- `com.apple.AddressBook.ContactsAccountsService`
- `com.apple.private.contacts`
- `com.apple.private.photos.service.internal.cloud`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.allow.overridable`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.Messages`
- `com.apple.private.security.storage.MessagesEscrow`
- `com.apple.private.security.storage.MessagesMetaData`
- `com.apple.rootless.storage.remotemanagementd`

**Credentials and keys**

- `com.apple.private.system-keychain`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.private.iokit.interactive-push`

**Network and iCloud**

- `com.apple.developer.aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-extended-share-access`
- `com.apple.developer.icloud-services`
- `com.apple.icloud.fmfd.access`
- `com.apple.private.appleaccount.app-hidden-from-icloud-settings`
- `com.apple.private.aps-client-cert-access`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.buddyAccess`
- `com.apple.private.cloudkit.customAccounts`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.dark-wake-network-reachability`
- `com.apple.private.ids.idquery-cache`
- `com.apple.private.ids.idquery-cache-update`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.high-priority`
- `com.apple.private.ids.registration`
- `com.apple.private.ids.remoteurlconnection`

**Other**

- `com.apple.CommCenter.fine-grained`
- `com.apple.Contacts.database-allow`
- `com.apple.CoreRoutine.SafetyMonitor`
- `com.apple.StatusKit.publish.types`
- `com.apple.StatusKit.subscribe.types`
- `com.apple.application-identifier`
- `com.apple.asktod`
- `com.apple.authkit.client.internal`
- `com.apple.communicationtrustd`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.hardened-process`
- `com.apple.developer.hardened-process.hardened-heap`
- `com.apple.developer.notificationcenter-identifiers`
- `com.apple.developer.siri`
- `com.apple.developer.usersafety.client`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.duetexpertd.assistant-actions`
- `com.apple.fileprovider.share`
- `com.apple.findmy.findmylocate.friendshipservice`
- `com.apple.findmy.findmylocate.locationservice`
- `com.apple.findmy.findmylocate.settings`
- `com.apple.mediaanalysisd.client`
- `com.apple.message-payload-provider.host`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.private.CacheDelete`
- `com.apple.private.CloudSharing.SPI`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.attribution.usage-reporting-only.implicitly-assumed-identity`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.read-write`
- `com.apple.private.biome.writer`
- `com.apple.private.communicationsfilter`
- `com.apple.private.coreservices.canopenactivity`
- `com.apple.private.corespotlight.bundleid`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.dark-wake-push`
- `com.apple.private.dmd.emergency-mode`
- `com.apple.private.dmd.policy`
- `com.apple.private.donotdisturb.modeconfiguration.availability.client-identifiers`
- `com.apple.private.donotdisturb.settings.modify.client-identifiers`
- `com.apple.private.donotdisturb.settings.request.client-identifiers`
- `com.apple.private.donotdisturb.state.request.client-identifiers`
- `com.apple.private.donotdisturb.state.updates.client-identifiers`
- `com.apple.private.familycircle`
- `com.apple.private.feedback.centralized-feedback`
- `com.apple.private.icfcallserver`
- `com.apple.private.imavcore.imavagent`
- `com.apple.private.imcore.imdmessageservices`
- `com.apple.private.imcore.imdpersistence.database-access`
- `com.apple.private.imcore.imremoteurlconnection`
- `com.apple.private.imcore.imtranscoderservice`
- `com.apple.private.imcore.imtransferservice`
- `com.apple.private.interstellar.data-access`
- `com.apple.private.lockdownmoded.contact-exemptions.read`
- `com.apple.private.managed-settings.effective-read`
- `com.apple.private.messagesescrowd`
- `com.apple.private.notificationcenter.internalpushclient`
- `com.apple.private.protectedcloudstorage.keysyncing`
- `com.apple.private.push-to-wake`
- `com.apple.private.rtcreportingd`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`
- `com.apple.private.screensharing.screenControl`
- `com.apple.private.screentime-ask`
- `com.apple.private.screentime-communication`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.security.storage-exempt`
- `com.apple.private.sociallayer.highlights`
- `com.apple.private.sysdiagnose`
- `com.apple.private.translation`
- `com.apple.private.ubiquity-additional-kvstore-identifiers`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.proactive.PersonalizationPortrait.SocialHighlight`
- `com.apple.security.application-groups`
- `com.apple.security.attestation.access`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.process-info`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.spotlight.photos.entitledattributes`
- `com.apple.symptom_diagnostics.report`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.timed`
- `com.apple.transparency.kt`
- `com.apple.trustkit.frauddefensed`
- `com.apple.usermanagerd.persona.fetch`
- `com.apple.usersafety.service`

</details>

## Files

- `~/Library/Messages/chat.db`: The Messages SQLite database. ([source](https://jachimo.github.io/research/imessage-chatdb-reference))
- `~/Library/Messages/Attachments/`: Message attachments. ([source](https://jachimo.github.io/research/imessage-chatdb-reference))

## launchd jobs

- `com.apple.imagent` (agent): `/System/Library/LaunchAgents/com.apple.imagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [A Look at iMessage in iOS 14](https://projectzero.google/2021/01/a-look-at-imessage-in-ios-14.html) (Google Project Zero, 2021-01-28): Details the message pipeline, BlastDoor sandbox and restart throttling, mostly on macOS 11.1.

## What is missing

How to tell normal work from a problem, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about imagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=imagent%3A%20&process=imagent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22imagent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
