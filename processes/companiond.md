---
name: "companiond"
summary: "Apple's Companion Services daemon lets the Mac interact with companion devices; its man page does not say which devices or features."
summary_basis: documented
path: "/usr/libexec/companiond"
kind: agent
launchd_labels: ["com.apple.companiond"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# companiond

Apple's Companion Services daemon lets the Mac interact with companion devices; its man page does not say which devices or features.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about companiond](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22companiond%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=companiond%3A%20&process=companiond) |

## What it does

This launchd agent runs as the logged-in user and offers com.apple.CompanionServices and com.apple.DistributedTimers, which, with the DistributedTimersDaemon framework, suggests that it also handles timers shared between devices. Its entitlements, which show possible access rather than actual activity, cover HomeKit, iCloud, Find My location, app launching and proxied sign-in requests.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.companiond"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/companiond`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceLiverpool`, `kTCCServiceWillow`.
- **Entitlements:** 88, among them private user data (1), protected system storage (1), credentials and keys (1), kernel and hardware (1), Network and iCloud (15). They show what it may do, not what it does.
- **Mach services:** `com.apple.CompanionServices`, `com.apple.DistributedTimers`, `com.apple.companiond.xpc`, `com.apple.private.alloy.companion.auth-idswake`.
- **Network:** Its entitlements and frameworks suggest use of Apple push notifications, iCloud (CloudKit), Apple's device messaging service (IDS) and Rapport, Apple's framework for links between devices. No source found lists the servers it contacts.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.HomeKit`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.cloudkit.customAccounts`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.security.network.client`, `com.apple.security.network.server`, `com.apple.symptoms.NetworkOfInterest`

**Other:** `application-identifier`, `com.apple.CompanionLink`, `com.apple.PairingManager.HomeKit`, `com.apple.PairingManager.Read`, `com.apple.PairingManager.Write`, `com.apple.appletv.pbs.user-presentation-service-access`, `com.apple.appletv.pbs.user-profiles`, `com.apple.appprotectiond.read.access`, `com.apple.authentication-services-core.allow-authentication-request-proxying`, `com.apple.authkit.authorization-bundle-identifier-proxy`, `com.apple.authkit.client.internal`, `com.apple.authkit.client.private`, `com.apple.bluetooth.system`, `com.apple.carousel.wakegesturemonitor`, `com.apple.companionuiservice.client`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.hardened-process`, `com.apple.developer.homekit`, `com.apple.developer.homekit.background-mode`, `com.apple.findmy.findmylocate.fenceservice`, `com.apple.findmy.findmylocate.friendshipservice`, `com.apple.findmy.findmylocate.locationservice`, `com.apple.findmy.findmylocate.settings`, `com.apple.frontboard.launchapplications`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.homekit.private-spi-access`, `com.apple.linkd.registry`, `com.apple.linkd.transcript.privileged`, `com.apple.locationd.effective-bundle`, `com.apple.locationd.usage-oracle`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.appintents.extension-host`, `com.apple.private.application-service-browse`, `com.apple.private.associated-domains`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.homehubd`, `com.apple.private.homekit`, `com.apple.private.homekit.messaging`, `com.apple.private.homekit.modern-messaging`, `com.apple.private.mobiletimerd`, `com.apple.private.persona-read-all`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.private.userprofiles.read`, `com.apple.rapport`, `com.apple.rapport.Client`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.process-state`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.ts.springboard-services`, `com.apple.security.ts.system-info`, `com.apple.security.ts.tmpdir`, `com.apple.sharing.Client`, `com.apple.sharing.DeviceDiscovery`, `com.apple.sharing.Services`, `com.apple.springboard.CFUserNotification`, `com.apple.springboard.opensensitiveurl`, `com.apple.springboard.remote-alert`, `com.apple.symptom_analytics.query`, `com.apple.telephonyutilities.callservicesd`, `com.apple.usermanagerd.persona.fetch`, `platform-application`

</details>

## launchd jobs

- `com.apple.companiond` (agent): `/System/Library/LaunchAgents/com.apple.companiond.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss companiond

Seen it use too much CPU, or know what is missing here? [Open an issue about companiond](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=companiond%3A%20&process=companiond) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22companiond%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/companiond.md)
