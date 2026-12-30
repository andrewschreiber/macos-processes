---
name: "appleidsetupd"
summary: "Probably helps set up, repair and migrate Apple Account sign-in, including exchanges with nearby Apple devices; Apple does not describe it publicly."
summary_basis: inferred
path: "/usr/libexec/appleidsetupd"
kind: agent
launchd_labels: ["com.apple.appleidsetupd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# appleidsetupd

Probably helps set up, repair and migrate Apple Account sign-in, including exchanges with nearby Apple devices; Apple does not describe it publicly.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple Account sign-in |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about appleidsetupd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appleidsetupd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appleidsetupd%3A%20&process=appleidsetupd) |

## What it does

This launchd agent runs as the logged-in user and offers separate Mach services with setup, repair and agemigration in their names. Its entitlements cover Apple Account authentication, device pairing, Family Sharing, Screen Time settings and user notifications, but no public source found explains how it uses them.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.appleidsetupd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/appleidsetupd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apple Account setup and repair steps that call its services would probably fail or stall; no source confirms which screens depend on it. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceBluetoothAlways`, `kTCCServiceBluetoothPeripheral`.
- **Entitlements:** 78, among them private user data (1), protected system storage (1), credentials and keys (1), Network and iCloud (9). They show what it may do, not what it does.
- **Mach services:** `com.apple.appleidsetup.xpc`, `com.apple.appleidsetupd.agemigration.xpc`, `com.apple.appleidsetupd.repair.xpc`, `com.apple.appleidsetupd.setup.xpc`.
- **Network:** Its entitlements allow outgoing connections, Apple push, Apple's IDS messaging and system Bluetooth access; the exact servers are not documented.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.icloud.findmydeviced.access`, `com.apple.private.aps-connection-initiate`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.private.ids.registration`, `com.apple.security.network.client`, `com.apple.security.network.server`, `com.apple.security.ts.cloudkit-client`

**Other:** `abs-client`, `adi-client`, `application-identifier`, `com.apple.AppSSO.service-xpc`, `com.apple.CompanionLink`, `com.apple.PairingManager.Read`, `com.apple.PairingManager.Write`, `com.apple.account.dca.fullaccess`, `com.apple.accounts.idms.fullaccess`, `com.apple.appleidsetup.agemigration.client`, `com.apple.appleidsetup.repair.client`, `com.apple.appletv.pbs.user-presentation-service-access`, `com.apple.authkit.client.internal`, `com.apple.authkit.client.owner`, `com.apple.authkit.client.private`, `com.apple.authkit.property.companion-key-envelope`, `com.apple.bluetooth.system`, `com.apple.cdp.followup`, `com.apple.cdp.statemachine`, `com.apple.cdp.utility`, `com.apple.cdp.walrus`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.devicecheckd`, `com.apple.duet.activityscheduler.allow`, `com.apple.familycircle.agent`, `com.apple.managedconfiguration.profiled.configurationprofiles`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.adid`, `com.apple.private.applemediaservices`, `com.apple.private.attribution.implicitly-assumed-identity`, `com.apple.private.eligibilityd.fetchNewestPolicies`, `com.apple.private.eligibilityd.internalState`, `com.apple.private.familycircle`, `com.apple.private.followup`, `com.apple.private.game-center`, `com.apple.private.game-center.bypass-authentication`, `com.apple.private.hsa-authentication-processing`, `com.apple.private.managedclient.mdm.unenroll`, `com.apple.private.notificationcenter-system`, `com.apple.private.octagon`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.screen-time-settings`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.private.userprofiles.assertion-domains`, `com.apple.private.userprofiles.read`, `com.apple.private.userprofiles.read-write`, `com.apple.private.userprofiles.sync-manager`, `com.apple.security.attestation.access`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.ts.identity-services-client`, `com.apple.security.ts.mobile-keybag-access`, `com.apple.security.ts.springboard-services`, `com.apple.security.ts.system-info`, `com.apple.sharing.Services`, `com.apple.sharing.Session`, `com.apple.springboard.CFUserNotification`, `com.apple.springboard.opensensitiveurl`, `com.apple.springboard.remote-alert`, `com.apple.usermanagerd.persona.create`, `com.apple.usermanagerd.persona.delete`, `com.apple.usermanagerd.persona.fetch`, `platform-application`

</details>

## launchd jobs

- `com.apple.appleidsetupd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.appleidsetupd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss appleidsetupd

Seen it use too much CPU, or know what is missing here? [Open an issue about appleidsetupd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appleidsetupd%3A%20&process=appleidsetupd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appleidsetupd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/appleidsetupd.md)
