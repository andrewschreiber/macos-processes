---
name: "biomesyncd"
summary: "Syncs Biome data, the macOS store of activity records, between devices registered to the same Apple account."
summary_basis: documented
path: "/usr/libexec/biomesyncd"
kind: agent
launchd_labels: ["com.apple.biomesyncd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# biomesyncd

Syncs Biome data, the macOS store of activity records, between devices registered to the same Apple account.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Screen Time (Share Across Devices), iCloud |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about biomesyncd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22biomesyncd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=biomesyncd%3A%20&process=biomesyncd) |

## What it does

It runs as a launchd agent for the logged-in user. Its man page points to biomed as the related daemon, and BiomeAgent is another Biome process seen in Activity Monitor.

**History.** The man page is dated November 12, 2020. Eclectic Light says Biome seems to have become a separate entity around macOS Catalina and was quite active by Monterey.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.biomesyncd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/biomesyncd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 6 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably, Biome records stop syncing between this Mac and your other devices, so iPhone or iPad app usage in the Mac's Biome folder could be missing or outdated. (inferred)

## Why it gets busy

- Runaway CPU use by Biome processes has been reported sporadically, in an article from the macOS Monterey period that gives no confirmed cause. ([reported](https://eclecticlight.co/2022/06/27/biome-isnt-about-biometrics-but-suggestions/))
- Probably busier when a batch of records arrives from another device. ([inferred](https://github.com/SonyCore/biome-screentime-exporter))

**Normal or not?** Late data alone does not show a fault: one export tool's developer says iPhone and iPad events arrive in batches, sometimes hours late, so recent hours can be empty.

## What you can do

- If iPhone or iPad app usage is missing on the Mac, turn on Share Across Devices in Screen Time settings on each device, then allow time for iCloud to sync. **Risk:** Shares app usage history among devices on your Apple account. ([reported](https://github.com/ActivityWatch/aw-import-screentime))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 39, among them private user data (1), kernel and hardware (1), Network and iCloud (16). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.biomesyncd`, `com.apple.biome.ContextSync`, `com.apple.biomesyncd.sync`, `com.apple.private.alloy.contextsync-idswake`, `com.apple.private.alloy.contextsync.local-idswake`.
- **Network:** Its entitlements allow client and server connections, multicast, iCloud (CloudKit), Apple push notifications and Apple's device messaging service. It also links Rapport. This suggests sync through iCloud and directly with nearby devices. No source found lists its hosts or ports.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Kernel and hardware:** `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.developer.networking.multicast`, `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `application-identifier`, `com.apple.CascadeSets.donate.internal`, `com.apple.CompanionLink`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-write`, `com.apple.private.biome.sensorActivation`, `com.apple.private.intelligencetasks.sets.maintenance.client`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.userprofiles.read`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.ts.mobile-keybag-access`, `com.apple.security.ts.tmpdir`, `com.apple.trial.client`, `com.apple.uservault`, `com.apple.wifi.manager-access`, `platform-application`

</details>

## Files

- `~/Library/Biome/sync/sync.db`: Device metadata, including synced device identifiers. ([source](https://github.com/ActivityWatch/aw-import-screentime))
- `~/Library/Biome/streams/restricted/App.InFocus/remote/`: App usage records from other devices, one folder per device ID. ([source](https://github.com/ActivityWatch/aw-import-screentime))
- `/System/Library/LaunchAgents/com.apple.biomesyncd.plist`: The launchd job for this agent. ([source](https://eclecticlight.co/2022/06/27/biome-isnt-about-biometrics-but-suggestions/))

## launchd jobs

- `com.apple.biomesyncd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.biomesyncd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Biome Mac \<\> iPhone sync trouble, please help!](https://developer.apple.com/forums/thread/842219) (Apple Developer Forums, 2026-08): Examines sync.db when iPhone records stop reaching a Mac on macOS 26.6. Does not name biomesyncd.
2. [Biome isn't about biometrics, but suggestions](https://eclecticlight.co/2022/06/27/biome-isnt-about-biometrics-but-suggestions/) (The Eclectic Light Company, 2022-06-27): Explains Biome's parts, folders and launchd jobs, and mentions reports of high CPU and large folders.
3. [biome-screentime-exporter](https://github.com/SonyCore/biome-screentime-exporter) (GitHub): Describes synced app usage records and how late they can arrive. Does not name biomesyncd.
4. [aw-import-screentime](https://github.com/ActivityWatch/aw-import-screentime) (GitHub): Shows where synced device data sits and what to check when it is empty. Does not name biomesyncd.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss biomesyncd

Seen it use too much CPU, or know what is missing here? [Open an issue about biomesyncd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=biomesyncd%3A%20&process=biomesyncd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22biomesyncd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/biomesyncd.md)
