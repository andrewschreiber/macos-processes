---
name: "siriactionsd"
summary: "Background daemon for the Shortcuts app that coordinates running and syncing shortcuts and handles related tasks."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/VoiceShortcuts.framework/Versions/A/Support/siriactionsd"
kind: agent
launchd_labels: ["com.apple.siriactionsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# siriactionsd

Background daemon for the Shortcuts app that coordinates running and syncing shortcuts and handles related tasks.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/siriactionsd)

## Why is siriactionsd using so much CPU?

- A shortcut that runs very often. One user traced constant activity to a third-party launcher running a simple shortcut every 15 seconds. ([forums.macrumors.com](https://forums.macrumors.com/threads/what-is-siriactiond-and-why-is-it-using-so-many-resources.2424622), reported, not rechecked)
- Startup on a macOS 27.0 beta. One tester logged about 4,820 lines from it in 30 seconds; it settled within minutes, and its own CPU use stayed low. ([github.com](https://github.com/jizhi0v0/macos27-beta-issues/blob/main/feedback/shortcuts.md), reported)
- A temporary folder that keeps filling. One user reported millions of unwanted items under ~/Library/Shortcuts/Temporary. ([discussions.apple.com](https://web.archive.org/web/20261118130412/https://discussions.apple.com/thread/255458298), reported, not rechecked)

**Normal or not?** It can run even without Siri: The Eclectic Light Company saw it during startup on macOS Tahoe with Siri Requests turned off.

## What you can do

- Look for a launcher or other third-party app that runs a shortcut on a short timer, and turn that automation off there. This worked for one user. **Risk:** Whatever the app did with the shortcut stops updating. ([forums.macrumors.com](https://forums.macrumors.com/threads/what-is-siriactiond-and-why-is-it-using-so-many-resources.2424622), reported, not rechecked)
- In Shortcuts, click Automation, filter by Turned On, open any shortcut that should not run by itself and remove its automation trigger. **Risk:** The shortcut stops running automatically until you set the trigger up again. ([support.apple.com](https://support.apple.com/guide/shortcuts-mac/add-automations-apdfbdbd7123/mac), documented)
- If siriactionsd is listed under Full Disk Access, leave it off unless a shortcut fails without it. This limits file access, not CPU use. **Risk:** Shortcuts that need protected files may fail. ([tidbits.com](https://tidbits.com/2026/10/12/why-full-disk-access-matters-and-what-apple-should-fix/), reported)

## Is siriactionsd a virus?

The genuine siriactionsd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.siriactionsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/VoiceShortcuts.framework/Versions/A/Support/siriactionsd`.

## Can I disable siriactionsd?

- Running and syncing shortcuts would probably fail, because the man page says this daemon coordinates both. (inferred)
- Control Center control extensions for display, screenshot and window controls crashed at every login in one modified system image with this daemon disabled. ([github.com](https://github.com/tiann/iDroid/pull/4020), reported)

**Supported way to turn it off.** Shortcuts \> Settings \> General \> iCloud Sync controls syncing only. No supported switch for the whole daemon was found.

## What does siriactionsd do?

launchd runs it as an agent for the logged-in user, not as root. Its job registers Mach services for Shortcuts, push messages and Shortcuts notifications. Its entitlements cover iCloud, HomeKit, Siri, App Intents, Focus modes and Apple's on-device models. These show what it may access, not what it does on every Mac.

**Starts.** On demand.

**Connected with.** Shortcuts app, Shortcuts automations, iCloud Sync for Shortcuts.

**History.** Its man page is dated September 8, 2021.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 14 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 8.21 s in the first hour after startup |
| Wakeups, idle desktop | 6 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceAppleEvents`, calendars, media library, photos, screen recording, `kTCCServiceSystemPolicyAppData`.
- **Entitlements:** 126, among them private user data (5), protected system storage (6), credentials and keys (1), kernel and hardware (1), Network and iCloud (15). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.aps.siriactionsd`, `com.apple.private.alloy.shortcuts-idswake`, `com.apple.shortcuts.systemshortcutservice.runner`.
- **Network:** It has CloudKit and Apple push notification entitlements, which fit syncing shortcuts through iCloud. Shortcuts may contact other servers, depending on their actions.

<details><summary>All 126 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.allow-prompting`
- `com.apple.security.personal-information.addressbook`
- `com.apple.security.personal-information.calendars`
- `com.apple.security.personal-information.photos-library`

**Protected system storage**

- `com.apple.private.security.storage.MobileAssetGenerativeModels`
- `com.apple.private.security.storage.os_eligibility.readonly`
- `com.apple.rootless.storage.coreduet_knowledge_store`
- `com.apple.rootless.storage.shortcuts`
- `com.apple.rootless.storage.shortcuts_sandbox_profile`
- `com.apple.rootless.storage.voiceshortcuts`

**Credentials and keys**

- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.ids.messaging`
- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`
- `com.apple.security.network.server`

**Other**

- `com.apple.CommCenter.fine-grained`
- `com.apple.aned.private.ANEAccess.allow`
- `com.apple.application-identifier`
- `com.apple.bluetooth.system`
- `com.apple.chrono.controls`
- `com.apple.chrono.invalidate-timelines`
- `com.apple.chronoservices`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.homekit`
- `com.apple.developer.homekit.background-mode`
- `com.apple.developer.siri`
- `com.apple.developer.ubiquity-container-identifiers`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.fileprovider.acl-write`
- `com.apple.fileprovider.fetch-url`
- `com.apple.frontboard.launchapplications`
- `com.apple.frontboardservices.display-layout-monitor`
- `com.apple.generativeexperiences.availabilityService`
- `com.apple.homekit.private-spi-access`
- `com.apple.intents.extension.discovery`
- `com.apple.intents.uiextension.discovery`
- `com.apple.itunesstored.private`
- `com.apple.linkd.registry`
- `com.apple.linkd.transcript.privileged`
- `com.apple.managedconfiguration.profiled-access`
- `com.apple.modelcatalog.full-access`
- `com.apple.modelmanager.inference`
- `com.apple.private.MobileContainerManager.allowed`
- `com.apple.private.MobileContainerManager.deleteContainerContent`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.appintents.connection`
- `com.apple.private.appintents.extension-host`
- `com.apple.private.appintents.update-app-shortcut-apps`
- `com.apple.private.appleevents.allowedtosend`
- `com.apple.private.application-service-browse`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.biome.read-only`
- `com.apple.private.biome.read-write`
- `com.apple.private.controlcenter.service.moduleidentifiers`
- `com.apple.private.coreservices.cangetcurrentactivityinfo`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.corewifi`
- `com.apple.private.donotdisturb.mode.assertion.client-identifiers`
- `com.apple.private.donotdisturb.mode.assertion.user-requested.client-identifiers`
- `com.apple.private.donotdisturb.modeconfiguration.modify.client-identifiers`
- `com.apple.private.donotdisturb.modeconfiguration.request.client-identifiers`
- `com.apple.private.donotdisturb.modeconfiguration.updates.client-identifiers`
- `com.apple.private.donotdisturb.settings.request.client-identifiers`
- `com.apple.private.donotdisturb.state.updates.client-identifiers`
- `com.apple.private.generativesearch.client.search`
- `com.apple.private.intelligenceplatform.client-identifier`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.librarian.container-proxy`
- `com.apple.private.mobileinstall.allowedSPI`
- `com.apple.private.mobiletimerd`
- `com.apple.private.proactiveagentplatform.group-identifier`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sessionkit.assertionRequester`
- `com.apple.private.sessionkit.prominentPresentationAssertionRequester`
- `com.apple.private.spotlight.search.internal`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.private.usernotifications.notification-simulator`
- `com.apple.private.userprofiles.read`
- `com.apple.privatecloudcompute.knownRateLimits`
- `com.apple.privatecloudcompute.usage`
- `com.apple.proactiveagentplatform.orchestrator`
- `com.apple.proactiveagentplatform.orchestrator.features`
- `com.apple.runningboard.assertions.shortcuts`
- `com.apple.runningboard.assertions.siri`
- `com.apple.runningboard.launchprocess`
- `com.apple.runningboard.process-state`
- `com.apple.runningboard.terminateprocess`
- `com.apple.security.application-groups`
- `com.apple.security.automation.apple-events`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.files.bookmarks.app-scope`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.system-groups`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-only`
- `com.apple.security.temporary-exception.shared-preference.read-write`
- `com.apple.shortcuts.background-running`
- `com.apple.shortcuts.daemon`
- `com.apple.shortcuts.dialogpresentation`
- `com.apple.shortcuts.mac-helper`
- `com.apple.shortcuts.stepwise-execution`
- `com.apple.shortcuts.variable-injection`
- `com.apple.siri.VoiceShortcuts.xpc`
- `com.apple.siri.client_lite`
- `com.apple.siri.koa.donate.internal`
- `com.apple.usermanagerd.persona.fetch`

</details>

## Files

- `~/Library/Shortcuts/Temporary/com.apple.siriactionsd`: Temporary items. One user reported that clearing the Temporary folder did not stop it from filling with millions of items. ([source](https://web.archive.org/web/20261118130412/https://discussions.apple.com/thread/255458298))

## launchd jobs

- `com.apple.siriactionsd` (agent): `/System/Library/LaunchAgents/com.apple.siriactionsd.plist`

## Security history

- [CVE-2026-132488](https://support.apple.com/en-us/150143), fixed in macOS 27.3: An app may be able to access sensitive user data. Apple names the component Shortcuts, not this process.
- [CVE-2026-132450](https://support.apple.com/en-us/150143), fixed in macOS 27.3: A shortcut may be able to use sensitive data with certain actions without prompting the user. Apple names the component Shortcuts, not this process.
- [CVE-2026-132317](https://support.apple.com/en-us/150143), fixed in macOS 27.3: An app may be able to capture a user's screen. Apple names the component Shortcuts, not this process.
- [CVE-2026-112559](https://support.apple.com/en-us/149521), fixed in macOS 27.2: An app may be able to access sensitive user data. Apple names the component Shortcuts, not this process.
- [CVE-2026-112455](https://support.apple.com/en-us/149521), fixed in macOS 27.2: An app may be able to access sensitive user data. Apple names the component Shortcuts, not this process.

## Discussion elsewhere

1. [macos27-beta-issues: feedback/shortcuts.md](https://github.com/jizhi0v0/macos27-beta-issues/blob/main/feedback/shortcuts.md) (github.com, 2026-06-26): Log counts, build number and a failed retest for heavy logging after startup on a macOS 27 beta.
2. [macOS Files & Folders System Settings Confusing UI](http://w.lapcatsoftware.com/articles/2026/7/12.html) (lapcatsoftware.com, 2026-07-27): Screenshots show Files & Folders listing Full Disk Access for siriactionsd while the Full Disk Access pane shows it off.
3. [what is siriactiond and why is it using so many resources](https://forums.macrumors.com/threads/what-is-siriactiond-and-why-is-it-using-so-many-resources.2424622) (forums.macrumors.com): A user traces constant activity to a launcher running a shortcut every 15 seconds.
4. [How to prevent "com.apple.siriactionsd" folder storing millions of spurious items?](https://web.archive.org/web/20261118130412/https://discussions.apple.com/thread/255458298) (discussions.apple.com, archived copy): A report of the temporary folder refilling after it was cleared.

## What is missing

Result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about siriactionsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=siriactionsd%3A%20&process=siriactionsd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22siriactionsd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
