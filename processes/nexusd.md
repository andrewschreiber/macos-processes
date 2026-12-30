---
name: "nexusd"
summary: "Apple's Nexus daemon, which its man page says enables communication between devices. Apple does not say which devices or features."
summary_basis: documented
path: "/usr/libexec/nexusd"
kind: agent
launchd_labels: ["com.apple.nexusd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# nexusd

Apple's Nexus daemon, which its man page says enables communication between devices. Apple does not say which devices or features.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about nexusd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22nexusd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=nexusd%3A%20&process=nexusd) |

## What it does

It runs as a launchd agent for the logged-in user and offers the Mach service com.apple.nexus. Its entitlements cover HomeKit, device pairing, Companion Link, Bluetooth, peer-to-peer Wi-Fi, and media playback, which shows what it may use, not what it does on a given Mac.

**History.** The man page is dated December 15, 2019. No source found says which macOS version first included it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.nexusd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/nexusd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceWillow`.
- **Entitlements:** 43, among them private user data (1), protected system storage (1), credentials and keys (2), kernel and hardware (1), Network and iCloud (6). They show what it may do, not what it does.
- **Mach services:** `com.apple.nexus`.
- **Network:** Its entitlements allow outgoing and incoming connections and multicast. No source found names its hosts, ports, or protocols.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.HomeKit`

**Credentials and keys:** `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.developer.driverkit.userclient-access`

**Network and iCloud:** `com.apple.developer.networking.multicast`, `com.apple.private.ids.session`, `com.apple.private.ids.session-private`, `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `application-identifier`, `com.apple.CompanionLink`, `com.apple.PairingManager.HomeKit`, `com.apple.PairingManager.Read`, `com.apple.PairingManager.Write`, `com.apple.SiriVOXService.client`, `com.apple.SystemConfiguration.SCDynamicStore-write-access`, `com.apple.appletv.pbs.mediaremote`, `com.apple.appletv.pbs.user-presentation-service-access`, `com.apple.bluetooth.system`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.homekit`, `com.apple.developer.homekit.background-mode`, `com.apple.duet.activityscheduler.allow`, `com.apple.homekit.private-spi-access`, `com.apple.private.homekit`, `com.apple.private.homekit.pairing-identity`, `com.apple.private.homekit.pairing-identity.private`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.xpc.launchd.event-monitor`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.ts.mobile-keybag-access`, `com.apple.security.ts.play-audio`, `com.apple.security.ts.play-media`, `com.apple.security.ts.tmpdir`, `com.apple.soundboard.system`, `com.apple.wifip2pd`, `platform-application`

</details>

## launchd jobs

- `com.apple.nexusd` (agent): `/System/Library/LaunchAgents/com.apple.nexusd.plist`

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

## Discuss nexusd

Seen it use too much CPU, or know what is missing here? [Open an issue about nexusd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=nexusd%3A%20&process=nexusd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22nexusd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/nexusd.md)
