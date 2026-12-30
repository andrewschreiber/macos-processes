---
name: "geoanalyticsd"
summary: "Probably handles usage analytics for GeoServices, Apple's framework behind maps and place lookups. We found no public Apple description."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/GeoAnalytics.framework/geoanalyticsd"
kind: agent
launchd_labels: ["com.apple.geoanalyticsd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# geoanalyticsd

Probably handles usage analytics for GeoServices, Apple's framework behind maps and place lookups. We found no public Apple description.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On a schedule |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about geoanalyticsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22geoanalyticsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=geoanalyticsd%3A%20&process=geoanalyticsd) |

## What it does

It is a launchd agent that runs as the logged-in user and offers one Mach service, com.apple.geoanalyticsd. It sits inside the private GeoAnalytics framework and links GeoServices, Network and ProtocolBuffer. One of its entitlements is named for reading GeoServices analytic data. Others cover scheduled background activity and network delegation, which suggests deferred work and some network use, but we found no source that confirms what it sends or when.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.geoanalyticsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/GeoAnalytics.framework/geoanalyticsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 17, among them protected system storage (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.geoanalyticsd`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.geoanalyticsd`

**Network and iCloud:** `com.apple.private.network.delegation-whitelist`, `com.apple.private.network.socket-delegate`

**Other:** `com.apple.CommCenter.fine-grained`, `com.apple.application-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.geoservices.analyticdata.read`, `com.apple.geoservices.setanydefault`, `com.apple.multitasking.unlimitedassertions`, `com.apple.private.accounts.allaccounts`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.attribution.implicitly-assumed-identity`, `com.apple.security.system-container`, `com.apple.security.system-groups`, `com.apple.telephony.cupolicy-monitor-access`, `com.apple.telephony.cupolicy-rw-access`, `com.apple.timed`

</details>

## launchd jobs

- `com.apple.geoanalyticsd` (agent): `/System/Library/LaunchAgents/com.apple.geoanalyticsd.plist`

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
- What it connects to
- Its files on disk

## Discuss geoanalyticsd

Seen it use too much CPU, or know what is missing here? [Open an issue about geoanalyticsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=geoanalyticsd%3A%20&process=geoanalyticsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22geoanalyticsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/geoanalyticsd.md)
