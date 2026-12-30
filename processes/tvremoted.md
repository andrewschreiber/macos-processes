---
name: "tvremoted"
summary: "Apple's background service for Apple TV Remote features; finds, connects to and communicates with Apple TV devices on the local network."
summary_basis: documented
path: "/usr/libexec/tvremoted"
kind: agent
launchd_labels: ["com.apple.tvremoted"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# tvremoted

Apple's background service for Apple TV Remote features; finds, connects to and communicates with Apple TV devices on the local network.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple TV Remote, Apple TV, iPhone simulators in Xcode |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about tvremoted](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tvremoted%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tvremoted%3A%20&process=tvremoted) |

## What it does

It runs as a launchd agent for the logged-in user, not as root, links Apple's private TVRemoteCore framework, and is reached through the Mach service com.apple.tvremotecore.xpc. Its entitlements also cover Bluetooth, HomeKit, device pairing records and Apple account data.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.tvremoted"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/tvremoted`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Mac software that relies on it probably could not find or control an Apple TV. (inferred)
- In an iPhone simulation project, not on a Mac, the Remote app kept looking for the missing service, then closed by itself. ([reported](https://github.com/Developing-Gamer/agent-sim/pull/175))

## Why it gets busy

**Normal or not?** The Mac's own copy is /usr/libexec/tvremoted. Each booted iPhone simulator can run its own copy under launchd\_sim, from an iOS simruntime folder; one developer traced a Local Network prompt to such a copy.

## What you can do

- If a Local Network prompt names tvremoted, check for a booted iPhone simulator. One project disabled it in each simulator's disabled.plist before first boot. **Risk:** That simulator loses the Apple TV remote service; the author had not confirmed that the prompt stays away. ([reported](https://github.com/KellamA/pi2/issues/1286))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceBluetoothAlways`, microphone, `kTCCServiceWillow`.
- **Entitlements:** 71, among them private user data (1), credentials and keys (1), kernel and hardware (5), Network and iCloud (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.tvremotecore.xpc`.
- **Network:** It discovers, connects to and communicates with Apple TV devices on the local network, according to its man page.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.hid.manager.user-access-device`, `com.apple.private.hid.client.event-dispatch`, `com.apple.private.hid.client.event-monitor`, `com.apple.security.exception.iokit-user-client-class`, `com.apple.system.diagnostics.iokit-properties`

**Network and iCloud:** `com.apple.icloud.findmydeviced.localfindable.tvremote`, `com.apple.security.network.client`, `com.apple.security.network.server`, `com.apple.symptoms.NetworkOfInterest`

**Other:** `application-identifier`, `com.apple.CompanionLink`, `com.apple.PairingManager.Read`, `com.apple.PairingManager.RemovePeer`, `com.apple.PairingManager.Write`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.appletv.pbs.allow-screen-saver`, `com.apple.appletv.pbs.allow-sleep`, `com.apple.appletv.pbs.allow-user-interface-style-change`, `com.apple.appletv.pbs.allow-wake`, `com.apple.appletv.pbs.app-info-service-access`, `com.apple.appletv.pbs.mediaremote`, `com.apple.appletv.pbs.person-monitor-service-access`, `com.apple.appletv.pbs.person-monitor-service-access.write`, `com.apple.appletv.pbs.profile-picker-service-access`, `com.apple.appletv.pbs.profile-picker-service-access.read`, `com.apple.appletv.pbs.profile-picker-service-access.selectUser`, `com.apple.appletv.pbs.topshelf-content-service-access`, `com.apple.appletv.pbs.user-profiles`, `com.apple.appletv.pbs.user-profiles.select`, `com.apple.assistant.settings`, `com.apple.authkit.client.private`, `com.apple.bluetooth.doap`, `com.apple.bluetooth.system`, `com.apple.coreaudio.CanRecordPastData`, `com.apple.coreaudio.allow-opus-codec`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.homekit`, `com.apple.frontboard.launchapplications`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.homekit.private-spi-access`, `com.apple.homepodaccessorysettings.client`, `com.apple.intelligentrouting.recommendationservice`, `com.apple.itunesstored.private`, `com.apple.mediaremote.allow`, `com.apple.nano.nanoregistry.generalaccess`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.attribution.implicitly-assumed-identity`, `com.apple.private.controlcenter.service.moduleidentifiers`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.homekit`, `com.apple.private.homekit.home-location`, `com.apple.private.homekit.location`, `com.apple.private.sandbox.profile:embedded`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.springboard.launchapplications`, `com.apple.springboard.lockScreenContentAssertion`, `com.apple.springboard.remote-alert`, `com.apple.symptom_analytics.query`, `com.apple.watchlist.private`, `com.apple.wifi.manager-access`, `platform-application`

</details>

## launchd jobs

- `com.apple.tvremoted` (agent): `/System/Library/LaunchAgents/com.apple.tvremoted.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [An agent's iPhone simulator sets off a macOS Local Network prompt for \`tvremoted\`](https://github.com/KellamA/pi2/issues/1286) (GitHub, 2026-12-03): Traces a Local Network prompt to a simulator's tvremoted and describes how the project stopped it.
2. [Run the daemons iOS keeps asking for](https://github.com/Developing-Gamer/agent-sim/pull/175) (GitHub, 2026-12-23): Measures what the iOS Remote app does without tvremoted, on simulated iPhones, not Macs.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- Its files on disk

## Discuss tvremoted

Seen it use too much CPU, or know what is missing here? [Open an issue about tvremoted](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tvremoted%3A%20&process=tvremoted) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tvremoted%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/tvremoted.md)
