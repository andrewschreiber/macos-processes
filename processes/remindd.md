---
name: "remindd"
summary: "Probably the background service behind Reminders: stores reminders, syncs them with iCloud and other accounts, and handles alerts, even with the app closed."
summary_basis: inferred
path: "/usr/libexec/remindd"
kind: agent
launchd_labels: ["com.apple.remindd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# remindd

Probably the background service behind Reminders: stores reminders, syncs them with iCloud and other accounts, and handles alerts, even with the app closed.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/remindd)

## Why is remindd using so much CPU?

- Users of macOS Big Sur reported sustained high CPU use, with no confirmed cause found. One said turning off iCloud Reminders and restarting did not stop it. ([discussions.apple.com](https://web.archive.org/web/20261117142748/https://discussions.apple.com/thread/252990938), reported, not rechecked)
- A CalDAV server that rejects its requests. In one macOS 10.15 case it got HTTP 405 errors, sync failed, and its log then showed "Throttler denied operation". ([github.com](https://github.com/sabre-io/Baikal/issues/920), reported)
- A first sync, large shared-list changes, or attachments can cause larger network bursts. ([bytetally.app](https://bytetally.app/en/process/remindd/), reported)

**Normal or not?** One third-party reference says network use is usually quiet, with brief, small exchanges and larger bursts during a first sync or big shared-list changes. Apple publishes no normal range.

## What you can do

- Turn Reminders off in the iCloud settings, restart the Mac, then turn it back on. Results are mixed: at least one user said turning it off did not help. **Risk:** While off, iCloud reminders are unreachable on that Mac. First check that they appear on another device or iCloud.com. ([discussions.apple.com](https://web.archive.org/web/20261116202852/https://discussions.apple.com/thread/252451450), reported, not rechecked)
- If your own Baikal CalDAV server logs 405 errors for remindd, check base\_uri in baikal.yaml. Changing it from empty to / fixed one subdomain install. **Risk:** Affects every client; a wrong value can break sync for other devices. Back up the file first. ([github.com](https://github.com/sabre-io/Baikal/issues/920), reported)

## Is remindd a virus?

The genuine remindd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.remindd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/remindd`.

## Can I disable remindd?

- Reminders would probably stop syncing with iCloud and other accounts. (inferred)
- Scheduled reminders may not alert. A third-party reference says blocking or unloading the process may break sync or scheduled reminders. ([bytetally.app](https://bytetally.app/en/process/remindd/), reported)

**Supported way to turn it off.** iCloud sync only, macOS 15 or later: System Settings \> your name \> iCloud \> See All next to Saved to iCloud \> Reminders. No supported switch for the whole process was found.

## What does remindd do?

launchd starts it for each logged-in user as the agent com.apple.remindd, with Mach services that include push notification endpoints and a notification delegate for the Reminders app. Its entitlements cover CloudKit, push, accounts and location regions, which fits iCloud sync and location-based reminders; its man page is an unfilled template.

**Starts.** At login.

**Connected with.** Reminders app, iCloud Reminders, CalDAV reminder accounts in Internet Accounts, Third-party apps that read or write reminders.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 11 MB |
| CPU time, idle desktop | 0.07 s in 30 minutes, 0.7 s in the first hour after startup |
| Wakeups, idle desktop | 861 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 113, among them private user data (7), protected system storage (2), kernel and hardware (2), Network and iCloud (17). They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.aps.remindd`, `com.apple.aps.remindd.dataaccess`, `com.apple.aps.remindd.dataaccess.demo`.
- **Network:** Probably iCloud through CloudKit and Apple push, based on its entitlements. It also contacts CalDAV servers set up as accounts: a macOS 10.15.4 server log shows the user agent "remindd/1.0".

<details><summary>All 113 entitlements</summary>

**Private user data**

- `com.apple.private.calendar.changeIdTrackingOverride`
- `com.apple.private.calendar.has-adopted-modern-request-access-methods`
- `com.apple.private.calendar.syncclient`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.allow.overridable`
- `com.apple.private.tcc.kill-on-assumed-identity-authorization-change`
- `com.apple.private.tcc.manager.check-by-audit-token`

**Protected system storage**

- `com.apple.private.security.storage.MobileAssetGenerativeModels`
- `com.apple.rootless.storage.shortcuts`

**Kernel and hardware**

- `com.apple.private.kernel.override-cpumon`
- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-extended-share-access`
- `com.apple.developer.icloud-services`
- `com.apple.private.aps-client-cert-access`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.customAccounts`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`
- `com.apple.security.ts.cloudkit-client`

**Other**

- `NSSupportsAlarmKit`
- `application-identifier`
- `com.apple.CommCenter.fine-grained`
- `com.apple.CoreRoutine.LocationOfInterest`
- `com.apple.aned.private.ANEAccess.allow`
- `com.apple.application-identifier`
- `com.apple.appprotectiond.guard.access`
- `com.apple.appprotectiond.read.access`
- `com.apple.assistant.cdm.client`
- `com.apple.authkit.client.private`
- `com.apple.chronoservices`
- `com.apple.coreduetd.allow`
- `com.apple.corespotlight.search.allowed.bundleIDs`
- `com.apple.developer.ubiquity-container-identifiers`
- `com.apple.developer.ubiquity-kvstore-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.feedbackd.client-forms`
- `com.apple.findmy.findmylocate.settings`
- `com.apple.frontboard.launchapplications`
- `com.apple.generativeexperiences.availabilityService`
- `com.apple.intelligenceplatform.View`
- `com.apple.linkd.registry`
- `com.apple.linkd.transcript.privileged`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.region_proxy_service`
- `com.apple.locationd.usage_oracle`
- `com.apple.managedconfiguration.profiled-access`
- `com.apple.mkb.usersession.info`
- `com.apple.mobile.deleted.AllowFreeSpace`
- `com.apple.modelcatalog.full-access`
- `com.apple.modelmanager.inference`
- `com.apple.nano.nanoregistry.generalaccess`
- `com.apple.odi.internal`
- `com.apple.private.CacheDelete`
- `com.apple.private.DistributedEvaluation.RecordAccess-com.apple.reminders.des`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.alarmkit.bundleIdentifier`
- `com.apple.private.appintents.allowed-bundle-identifiers`
- `com.apple.private.appintents.extension-host`
- `com.apple.private.appintents.relevant.custom-identifier-allowed`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.bypass-asset-types-check`
- `com.apple.private.attribution.implicitly-assumed-identity`
- `com.apple.private.biome.read-write`
- `com.apple.private.canGetAppLinkInfo`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.corespotlight.bundleid`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.dark-wake-push`
- `com.apple.private.dprivacyd.allow`
- `com.apple.private.intelligenceplatform.views.read-only`
- `com.apple.private.push-to-wake`
- `com.apple.private.replicator.dataProvider`
- `com.apple.private.secure-apsclientv2`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.suggestions.reminders`
- `com.apple.private.ubiquity-kvstore-access`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.private.xpc.domain-extension`
- `com.apple.proactive.eventtracker`
- `com.apple.reminders.replicatorclient.entitlement`
- `com.apple.runningboard.launchprocess`
- `com.apple.runningboard.process-state`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.exception.sysctl.read-only`
- `com.apple.security.ts.application-group-support`
- `com.apple.security.ts.asset-access`
- `com.apple.security.ts.location-services`
- `com.apple.security.ts.power-assertions`
- `com.apple.security.ts.springboard-services`
- `com.apple.security.ts.tmpdir`
- `com.apple.springboard.shortcutitems.fullaccess`
- `com.apple.symptom_diagnostics.report`
- `com.apple.trial.client`
- `com.apple.usermanagerd.persona.fetch`
- `seatbelt-profiles`

</details>

## Files

- `~/Library/Group Containers/group.com.apple.reminders/Container_v1/Stores/Data-*.sqlite`: Reminders databases, with a UUID in the file name. They hold personal data, so do not edit or delete them by hand. ([source](https://forums.macrumors.com/threads/reminders-app-on-mac-blank-after-migrating-to-new-mac.2393387))

## Management profile keys

- `allowCloudReminders (com.apple.applicationaccess)`: False disables iCloud Reminders services. macOS 10.12 or later, default true, not allowed with User Enrollment. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.remindd` (agent): `/System/Library/LaunchAgents/com.apple.remindd.plist`

## Security history

- [CVE-2016-1770](https://support.apple.com/HT206167), fixed in OS X El Capitan 10.11.4: Clicking a tel link can make a call without prompting the user. Apple's entry names Reminders, not remindd. Apple names the component Reminders, not this process.

## Discussion elsewhere

1. [macOS 10.15 Catalina sync with Reminders app is broken](https://github.com/sabre-io/Baikal/issues/920) (GitHub, 2020-05-02): Client and server logs for a failed CalDAV sync, plus the server setting that fixed it.

## What is missing

Result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about remindd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=remindd%3A%20&process=remindd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22remindd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
