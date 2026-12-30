---
name: "donotdisturbd"
summary: "Manages Do Not Disturb and its configuration, part of Focus on current macOS."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/DoNotDisturbServer.framework/Support/donotdisturbd"
kind: agent
launchd_labels: ["com.apple.donotdisturbd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# donotdisturbd

Manages Do Not Disturb and its configuration, part of Focus on current macOS.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Focus, Do Not Disturb, Focus status sharing, Share across devices (Focus), Focus schedules and Focus filters |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about donotdisturbd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22donotdisturbd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=donotdisturbd%3A%20&process=donotdisturbd) |

## What it does

A launchd agent from the private DoNotDisturbServer framework, run as the logged-in user, it probably also answers other processes that ask about Focus. Its entitlements include location, app launch and app intents access, probably for Focus schedules and filters.

**History.** Its man page is dated November 12, 2020. Users reported high CPU in the macOS 12 betas in June 2021, and one poster suspected the then new Focus feature.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.donotdisturbd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/DoNotDisturbServer.framework/Support/donotdisturbd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.24 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Focus modes, including Do Not Disturb, probably stop turning on or off or following schedules. (inferred)
- Focus syncing and status sharing probably stop working on this Mac. (inferred)

**Supported way to turn it off.** In System Settings \> Focus, Share across devices (on by default) controls syncing with your other devices, and Focus status controls sharing with contacts. Turning off either is not documented to stop the process.

## Why it gets busy

- Users reported about 85 to 100% CPU on macOS 12 betas and macOS 13.0, with relaunches after a kill. The thread has no confirmed cause or Apple reply. ([reported](https://developer.apple.com/forums/thread/681860))
- One user's 2023 diagnostic report logs high CPU use three times, and the user says it takes up memory. No cause is given. ([reported](https://gist.github.com/trebolcinco/bb55b6dfe7261091a04d1edccdfb768d))
- Probably works in short bursts when a Focus turns on or off, a schedule starts, or another device syncs a change. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, `kTCCServiceLiverpool`.
- **Entitlements:** 84, among them private user data (5), protected system storage (1), Network and iCloud (15). They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.aps.donotdisturb.sync-engine`, `com.apple.donotdisturb.appconfiguration.service`, `com.apple.donotdisturb.availability.service`.
- **Network:** Probably uses Apple push notifications, iCloud (CloudKit) and Apple's device messaging service (IDS) to sync Focus and share its status, inferred from entitlements and Mach service names. No specific hosts are confirmed.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.calendar.has-adopted-modern-request-access-methods`, `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.read`, `com.apple.private.tcc.manager.check-by-audit-token`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.DoNotDisturb`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.private.ids.remotecredentials`, `com.apple.private.ids.session`, `com.apple.private.ids.session-private`, `com.apple.private.ids.sub-services`, `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `application-identifier`, `com.apple.StatusKit.publish.types`, `com.apple.appintents-extension-hosting-allowed`, `com.apple.application-identifier`, `com.apple.appprotectiond.guard.access`, `com.apple.appprotectiond.read.access`, `com.apple.duet.activityscheduler.allow`, `com.apple.extensionkit.host.extension-point-identifiers`, `com.apple.findmy.findmylocate.friendshipservice`, `com.apple.findmy.findmylocate.locationservice`, `com.apple.findmy.findmylocate.settings`, `com.apple.frontboard.launchapplications`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.intents.extension.discovery`, `com.apple.linkd.registry`, `com.apple.linkd.transcript.privileged`, `com.apple.locationd.activity`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.prompt_behavior`, `com.apple.locationd.region_proxy_service`, `com.apple.locationd.status`, `com.apple.locationd.usage_oracle`, `com.apple.nano.nanoregistry`, `com.apple.personalization.notificationCategorization`, `com.apple.private.appintents.connection`, `com.apple.private.appintents.extension-host`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.carkit.dnd`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.corespotlight.allownotifications`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.imcore.imremoteurlconnection`, `com.apple.private.memorystatus`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sleepd`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.private.usernotifications.settings`, `com.apple.runningboard.assertions.siri`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.process-state`, `com.apple.runningboard.terminateprocess`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.mach-register.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.ts.mach-task-name`, `com.apple.security.ts.nano-preference.read-write`, `com.apple.security.ts.springboard-services`, `com.apple.security.ts.tmpdir`, `com.apple.shortcuts.background-running`, `com.apple.surfboard.immersion-client`, `com.apple.surfboard.scenesession-updates`, `com.apple.systemstatus.publisher.domains`, `platform-application`, `seatbelt-profiles`

</details>

## Files

- `~/Library/DoNotDisturb/DB/Assertions.json`: Records a manually turned on Focus. Reading it can require Full Disk Access. The link to this daemon is inferred. ([source](https://gist.github.com/drewkerr/0f2b61ce34e2b9e3ce0ec6a92ab05c18))
- `~/Library/DoNotDisturb/DB/ModeConfigurations.json`: Holds Focus modes and their trigger schedules. The link to this daemon is inferred. ([source](https://gist.github.com/drewkerr/0f2b61ce34e2b9e3ce0ec6a92ab05c18))

## launchd jobs

- `com.apple.donotdisturbd` (agent): `/System/Library/LaunchAgents/com.apple.donotdisturbd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Script to read the current Focus mode](https://gist.github.com/drewkerr/0f2b61ce34e2b9e3ce0ec6a92ab05c18) (GitHub Gist): Shows the layout of the Focus data files. Comments cover Full Disk Access and mixed results on macOS 26.
2. [macOS 12 beta - background task "donotdisturbd" causes CPU overload for MacBook Pro 2019](https://developer.apple.com/forums/thread/681860) (Apple Developer Forums, 2021-06): Several users report high CPU, from the macOS 12 betas to macOS 13.0, with no fix posted.
3. [what's with the donotdisturbd using such high cpu](https://web.archive.org/web/20261116204021/https://discussions.apple.com/thread/254801861) (Apple Community, archived copy): An iMac user on macOS 13.2 reports frequent high CPU. No clear fix was found.
4. [Diagnostic report with donotdisturbd high CPU entries](https://gist.github.com/trebolcinco/bb55b6dfe7261091a04d1edccdfb768d) (GitHub Gist, 2023-06-18): Full system report from a Mac with memory complaints and logged high CPU events for this process.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss donotdisturbd

Seen it use too much CPU, or know what is missing here? [Open an issue about donotdisturbd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=donotdisturbd%3A%20&process=donotdisturbd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22donotdisturbd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/donotdisturbd.md)
