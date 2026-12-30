---
name: "appstoreagent"
summary: "Supports the App Store. Reports tie it to app downloads, installs and updates, plus Apple Arcade background tasks."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/AppStoreDaemon.framework/Support/appstoreagent"
kind: agent
launchd_labels: ["com.apple.appstoreagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# appstoreagent

Supports the App Store. Reports tie it to app downloads, installs and updates, plus Apple Arcade background tasks.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/appstoreagent)

## Why is appstoreagent using so much CPU?

- On macOS 27.0, the weekly Arcade task ArcadeResetPO could be scheduled in the past and run repeatedly, keeping dasd and appstoreagent busy. ([github.com](https://github.com/jerrymaxxx8/macos27-appstoreagent-cpu-fix), reported)
- On macOS 27.0 developer beta 2, a failing database query (no such column: active\_launch\_events.recent\_launch\_times) was logged while the process used over 100% of one core. ([ye-yu.com](https://ye-yu.com/en/blog/macos-golden-gate-27-0-beta-2-fixing-appstoreagent-at-100-cpu-with-sigstop/), reported)
- App downloads and updates, including automatic updates and extra in-app content, probably use network and disk through it. ([support.apple.com](https://support.apple.com/guide/app-store/mchlp2257/mac), inferred)

**Normal or not?** One user's notes give a test for the macOS 27.0 loop: ArcadePayoutResetDate in com.apple.appstored stays in the past, and ArcadeResetPO entries fill the log. On a healthy Mac, the task runs and gets a future date.

## What you can do

- For the ArcadeResetPO loop, update to 27.0.1 or later. One user logged normal scheduling after 27.0.1, and no return on 27.2 or 27.2.1. **Risk:** Apple's notes do not name this bug; the fix rests on user observation. ([github.com](https://github.com/jerrymaxxx8/macos27-appstoreagent-cpu-fix), reported)
- If you must stay on 27.0, this script backs up ArcadePayoutResetDate in com.apple.appstored, moves it one week ahead, and restarts the agent. Read it and do a dry run first. **Risk:** Workaround that changes an App Store preference; the loop can return the next week. ([github.com](https://github.com/phobox360/dasd-arcade-loop-fix), reported)

## Is appstoreagent a virus?

The genuine appstoreagent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.appstoreagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppStoreDaemon.framework/Support/appstoreagent`.

## Can I disable appstoreagent?

- App Store downloads, installs and updates can fail or pause. ([github.com](https://github.com/jerrymaxxx8/macos27-appstoreagent-cpu-fix), reported)
- Automatic updates pause while the process is suspended. ([peanut996.com](https://peanut996.com/macos-appstoreagent-high-cpu/), reported)

**Supported way to turn it off.** No switch for the whole agent is known. To stop automatic app updates: App Store \> Settings \> Automatic Updates.

## What does appstoreagent do?

It runs as the logged-in user, and launchd restarts it on demand. Its launchd job also registers services for push notifications, on-demand resources and cache deletion, and user logs show it registering Arcade tasks with dasd, the system's background task scheduler.

**Starts.** On demand.

**Connected with.** App Store, Automatic app updates, Apple Arcade, TestFlight.

**History.** The man page is dated 2018-03-01. High CPU use was reported on macOS 27.0 developer betas in June and July 2026, and a weekly Arcade task loop on 27.0 in September 2026.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.1 MB |
| CPU time, idle desktop | 0.04 s in 30 minutes, 0.43 s in the first hour after startup |
| Wakeups, idle desktop | 263 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 82, among them private user data (1), protected system storage (2), security controls (1), credentials and keys (4), Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** 14, for example `com.apple.appstoreagent.CacheDelete`, `com.apple.appstoreagent.legacy`, `com.apple.appstoreagent.xpc`.

<details><summary>All 82 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.AppStoreSandboxes`
- `com.apple.private.security.storage.installcoordinationd`

**Security controls**

- `com.apple.private.security.bootpolicy.readonly`

**Credentials and keys**

- `com.apple.keystore.absinthe`
- `com.apple.keystore.sik.access`
- `com.apple.private.LocalAuthentication.CallerName`
- `keychain-access-groups`

**Network and iCloud**

- `com.apple.networkd.configure_connection_pool`
- `com.apple.networkd.set_source_application`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`

**Other**

- `adi-client`
- `com.apple.ap.adservicesd.statusconditionclient.allow_write`
- `com.apple.appstored-services-host.testflight`
- `com.apple.authkit.authorization-bundle-identifier-proxy`
- `com.apple.authkit.client.internal`
- `com.apple.backgroundassets.appstore`
- `com.apple.coreduetd.allow`
- `com.apple.dock.appstore`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.lsapplicationproxy.deviceidentifierforvendor`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.nfcd.hwmanager`
- `com.apple.nfcd.info`
- `com.apple.private.AuthorizationServices`
- `com.apple.private.CacheDelete`
- `com.apple.private.InstallCoordination.allowed`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.MobileContainerManager.otherIdLookup`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.OAHSoftwareUpdate`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.adid`
- `com.apple.private.applemediaservices`
- `com.apple.private.appstored`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.read-only`
- `com.apple.private.biometrickit.allow-default`
- `com.apple.private.coreservices.canUseDeviceEncryptionService`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.domain-extension`
- `com.apple.private.fpsd.client`
- `com.apple.private.game-center`
- `com.apple.private.install.distributor-info-source`
- `com.apple.private.launchservices.cansetapplicationstrusted`
- `com.apple.private.managedclient.managedapps.install`
- `com.apple.private.mas-receipt-installer`
- `com.apple.private.mobileinstall.allowedSPI`
- `com.apple.private.nsurlsession-allow-override-connection-pool`
- `com.apple.private.nsurlsession.impersonate`
- `com.apple.private.nsurlsession.set-task-priority`
- `com.apple.private.security.app-install`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sqlite.sqlite-encryption`
- `com.apple.private.storagekitd.info`
- `com.apple.private.store.privileged.odr`
- `com.apple.private.store.privileged.task`
- `com.apple.private.storekit`
- `com.apple.private.system_installd.connection`
- `com.apple.private.uninstalld.client`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.runningboard.process-state`
- `com.apple.runningboard.terminateprocess`
- `com.apple.security.application-groups`
- `com.apple.security.attestation.access`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.hardened-process.checked-allocations.enforce-checked-pointer-arithmetic-overflow`
- `com.apple.security.hardened-process.dyld-ro`
- `com.apple.security.hardened-process.enhanced-security-version-string`
- `com.apple.security.hardened-process.hardened-heap`
- `com.apple.security.hardened-process.platform-restrictions`
- `com.apple.security.system-groups`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.sbpl`
- `com.apple.spaceattribution.private`
- `com.apple.usermanagerd.persona.fetch`
- `fairplay-client`

</details>

## Files

- `~/Library/Caches/com.apple.appstoreagent`: Cache folder. Clearing it did not help one user with the macOS 27 beta CPU problem. ([source](https://peanut996.com/macos-appstoreagent-high-cpu/))

## Management profile keys

- `com.apple.appstore: restrict-store-softwareupdate-only`: If true, prevents the App Store from launching. In macOS 10.10 through 10.13 it limited installs to software updates. Apple does not say how it affects this agent. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/appstore.json))
- `com.apple.appstore: restrict-store-disable-app-adoption`: If true, users cannot adopt apps in the App Store. Apple does not say how it affects this agent. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/appstore.json))

## launchd jobs

- `com.apple.appstoreagent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.appstoreagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [macos27-appstoreagent-cpu-fix](https://github.com/jerrymaxxx8/macos27-appstoreagent-cpu-fix) (GitHub, 2026): Explains the weekly Arcade loop, how to check for it, and what changed after 27.0.1.
2. [macOS 27: dasd 与 appstoreagent 因 ArcadeResetPO 调度死循环导致高 CPU 占用及规避方案](https://github.com/shelken/nix-config/issues/82) (GitHub, 2026-09-26): Chinese issue with logs of appstoreagent rejecting a date set to 2099 and the loop resuming.
3. [记一次 macOS appstoreagent 进程高 CPU 占用排查与解决](https://peanut996.com/macos-appstoreagent-high-cpu/) (peanut996.com, 2026-06-24): Chinese write-up with a process sample that points to the ArcadeManager thread. Lists attempts that failed.
4. [macOS Golden Gate 27.0 Beta 2: Fixing appstoreagent at 100% CPU with SIGSTOP](https://ye-yu.com/en/blog/macos-golden-gate-27-0-beta-2-fixing-appstoreagent-at-100-cpu-with-sigstop/) (YeYu, 2026-07-04): Traces the beta 2 CPU problem to a missing database column. Its workaround suspends the agent.
5. [High CPU usage due to processes "appstoreagent" and "dasd" exactly between midnight and 9 am](https://forums.macrumors.com/threads/high-cpu-usage-due-to-processes-appstoreagent-and-dasd-exactly-between-midnight-and-9-am.2490572/) (MacRumors Forums, 2026-09-27): Thread on the overnight loop. One poster says 27.2 fixed it.

## What is missing

Result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about appstoreagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appstoreagent%3A%20&process=appstoreagent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appstoreagent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
