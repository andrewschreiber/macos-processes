---
name: "intelligentroutingd"
summary: "Gives recommendations based on history patterns, says Apple's man page, probably for where to play media, such as nearby AirPlay devices."
summary_basis: inferred
path: "/usr/libexec/intelligentroutingd"
kind: agent
launchd_labels: ["com.apple.intelligentroutingd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# intelligentroutingd

Gives recommendations based on history patterns, says Apple's man page, probably for where to play media, such as nearby AirPlay devices.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | AirPlay |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about intelligentroutingd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22intelligentroutingd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=intelligentroutingd%3A%20&process=intelligentroutingd) |

## What it does

This launchd agent runs as the logged-in user, offers the Mach service com.apple.intelligentroutingd.xpc.media, and has entitlements for AirPlay endpoints, HomeKit, nearby device presence, microlocation and read-only Biome access. Some forum posts tie it to Xcode, but it is in /usr/libexec as part of macOS, and at least one user saw it without Xcode installed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.intelligentroutingd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/intelligentroutingd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably playback device suggestions; no source describes the effect of stopping it. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceWillow`.
- **Entitlements:** 24, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.intelligentroutingd.xpc.media`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.CompanionLink`, `com.apple.airplay.endpoint.xpc`, `com.apple.avfoundation.allow-system-wide-context`, `com.apple.avfoundation.allows-access-to-device-list`, `com.apple.developer.homekit`, `com.apple.duet.activityscheduler.allow`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.locationd.milo_connection`, `com.apple.mediaexperience.endpoint.xpc`, `com.apple.microlocation.connection`, `com.apple.nearbyinteraction.background`, `com.apple.private.accounts.allaccounts`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.homekit`, `com.apple.private.nearbyinteraction.device-presence`, `com.apple.private.nearbyinteraction.privileged`, `com.apple.private.security.daemon-container`, `com.apple.proximitycontrol`, `com.apple.proximitycontrol.lockscreenControls`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.intelligentroutingd` (agent): `/System/Library/LaunchAgents/com.apple.intelligentroutingd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Unable to remove intelligentroutingd task](https://web.archive.org/web/20261118133540/https://discussions.apple.com/thread/255612430) (Apple Community, archived copy): A user reports daily freezes, full CPU use and heavy disk writes, and ended up erasing the drive.
2. ["intelligentroutingd" process eating up m…](https://web.archive.org/web/20261118141534/https://discussions.apple.com/thread/255701051) (Apple Community, archived copy): Reports very high CPU use on an M3 MacBook Air with macOS Sonoma 14.5.
3. ["intelligentroutingd" process taking up 7…](https://web.archive.org/web/20261118135141/https://discussions.apple.com/thread/255699718) (Apple Community, archived copy): Another user thread about its resource use.
4. [Anyone know what is intelligentroutingd, showing to take 18GB ram in activity monitor](https://forums.macrumors.com/threads/anyone-know-what-is-intelligentroutingd-showing-to-take-18gb-ram-in-activity-monitor.2415743) (MacRumors Forums): Reports very high memory use in Activity Monitor.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss intelligentroutingd

Seen it use too much CPU, or know what is missing here? [Open an issue about intelligentroutingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=intelligentroutingd%3A%20&process=intelligentroutingd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22intelligentroutingd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/intelligentroutingd.md)
