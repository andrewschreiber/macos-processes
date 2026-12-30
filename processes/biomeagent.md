---
name: "BiomeAgent"
summary: "Passes real-time events from Biome, which records app and user activity in streams, to subscribing parts of macOS."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/BiomeStreams.framework/Support/BiomeAgent"
kind: agent
launchd_labels: ["com.apple.BiomeAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# BiomeAgent

Passes real-time events from Biome, which records app and user activity in streams, to subscribing parts of macOS.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Contextual suggestions, Siri data (by entitlement) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about BiomeAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BiomeAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BiomeAgent%3A%20&process=BiomeAgent) |

## What it does

Apple's man page calls this per-user agent the "Biome operation graph execution launch agent" and points to two related processes, biomed and biomesyncd. Its launchd job also registers services named for Apple's Intelligence Platform, and its entitlements cover the Biome, Intelligence Platform and Siri data stores.

**History.** The man page is dated February 9, 2021. A 2022 article says Biome seems to have emerged around macOS Catalina and was quite active in Monterey, with BiomeAgent normally visible in Activity Monitor.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.BiomeAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/BiomeStreams.framework/Support/BiomeAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8 MB |
| CPU time, idle desktop | 0.09 s in 30 minutes, 3.82 s in the first hour after startup |
| Wakeups, idle desktop | 35 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably real-time Biome events stop reaching subscribers. No source found lists the visible effects. (inferred)

## Why it gets busy

- Scheduled view updates: every 2 hours, every 4 hours, daily and weekly, per one review of its launchd job. ([reported](https://trythrum.app/processes/biomeagent/))
- Daily pruning of old events and nightly database maintenance. ([reported](https://trythrum.app/processes/biomeagent/))
- A process that seems stuck. One user of an Intel iMac on macOS Tahoe saw it go above 90% CPU at times. ([reported](https://ihowto.tips/en/activitiy-monitor/biomeagent-high-cpu-usage.html))

**Normal or not?** One third-party guide expects short bursts during scheduled work, but not hours of continuous high CPU. It suggests reporting high use for days or repeated crashes to Apple.

## What you can do

- Run this in Terminal to see why launchd started it: launchctl blame gui/$(id -u)/com.apple.BiomeAgent **Risk:** None expected; read-only. ([reported](https://trythrum.app/processes/biomeagent/))
- If it stays stuck at high CPU, quit it in Activity Monitor. One user reported that this lowered its CPU use. **Risk:** Interrupts work in progress. launchd restarts it when needed, so the load can return. ([reported](https://ihowto.tips/en/activitiy-monitor/biomeagent-high-cpu-usage.html))

## What it can reach

- **Entitlements:** 15, among them private user data (1), protected system storage (4). They show what it may do, not what it does.
- **Mach services:** 8, for example `com.apple.biome.PublicStreamAccessService`, `com.apple.biome.access.user`, `com.apple.biome.compute.publisher.service.user`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.access.read`

**Protected system storage:** `com.apple.private.security.storage.Biome`, `com.apple.private.security.storage.IntelligencePlatform`, `com.apple.private.security.storage.SiriFeatureStore`, `com.apple.private.security.storage.SiriInference`

**Other:** `com.apple.PerfPowerServices.data-donation`, `com.apple.application-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.intelligenceplatform.IntelligencePlatformComputeService`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.sync`, `com.apple.proactive.eventtracker`, `com.apple.security.ts.tmpdir`, `com.apple.spaceattribution.private`, `com.apple.trial.client`

</details>

## Files

- `~/Library/Biome`: The user's Biome data, shared with other Biome processes. A 2022 article gives a typical size of around 150 MB. ([source](https://eclecticlight.co/2022/06/27/biome-isnt-about-biometrics-but-suggestions/))
- `~/Library/Biome/streams/restricted`: Event streams. On macOS 26, researchers found one, App.MenuItem, that logs the menu items a user selects. ([source](https://unit42.paloaltonetworks.com/new-macos-artifact-discovered/))
- `~/Library/Biome/sync/sync.db`: SQLite sync database. A developer forum post describes rows by stream, site and day. ([source](https://developer.apple.com/forums/thread/842219))

## launchd jobs

- `com.apple.BiomeAgent` (agent): `/System/Library/LaunchAgents/com.apple.BiomeAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [BiomeAgent on Mac: What It Is and Why CPU Is High](https://trythrum.app/processes/biomeagent/) (Thrum, 2026-11-19): Lists its scheduled tasks and Terminal commands to inspect it. The publisher sells a CPU monitor.
2. [New macOS Artifact Discovered](https://unit42.paloaltonetworks.com/new-macos-artifact-discovered/) (Unit 42, Palo Alto Networks, 2026-06-12): Shows what a Biome stream records on macOS 26 and how examiners read it. Does not name BiomeAgent.
3. [BiomeAgent - High CPU usage (macOS Tahoe)](https://ihowto.tips/en/activitiy-monitor/biomeagent-high-cpu-usage.html) (iHowTo.Tips, 2025-10-20): One user's account of high CPU on an Intel iMac, and what helped.
4. [Biome isn't about biometrics, but suggestions](https://eclecticlight.co/2022/06/27/biome-isnt-about-biometrics-but-suggestions/) (The Eclectic Light Company, 2022-06-27): Maps Biome executables, launchd jobs, folders and stream names in Monterey.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss BiomeAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about BiomeAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BiomeAgent%3A%20&process=BiomeAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BiomeAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/biomeagent.md)
