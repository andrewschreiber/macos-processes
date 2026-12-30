---
name: "ecosystemanalyticsd"
summary: "Analyzes which frameworks and APIs third-party apps use, for reports that Apple uses to improve its products."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/EcosystemAnalytics.framework/Support/ecosystemanalyticsd"
kind: daemon
launchd_labels: ["com.apple.ecosystemanalyticsd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ecosystemanalyticsd

Analyzes which frameworks and APIs third-party apps use, for reports that Apple uses to improve its products.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 27) |
| Discuss | [GitHub issues about ecosystemanalyticsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ecosystemanalyticsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ecosystemanalyticsd%3A%20&process=ecosystemanalyticsd) |

## What it does

This root launchd daemon from Apple's private EcosystemAnalytics framework links CoreAnalytics, which probably carries its reports. Its one Mach service, rosetta\_analysis, and its one entitlement name Rosetta, so it probably also analyzes apps that run through Rosetta, though the man page does not mention Rosetta or say when an analysis runs.

**History.** The macOS 27.3 man page is dated May 25, 2023; the first macOS version with the daemon is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ecosystemanalyticsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/EcosystemAnalytics.framework/Support/ecosystemanalyticsd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.ecosystemanalyticsd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Apple would probably not get this Mac's reports on third-party API use. Other effects are not known. (inferred)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.ecosystem_analytics.rosetta_analysis`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.ecosystem.rosetta`

</details>

## launchd jobs

- `com.apple.ecosystemanalyticsd` (daemon): `/System/Library/LaunchDaemons/com.apple.ecosystemanalyticsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss ecosystemanalyticsd

Seen it use too much CPU, or know what is missing here? [Open an issue about ecosystemanalyticsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ecosystemanalyticsd%3A%20&process=ecosystemanalyticsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ecosystemanalyticsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ecosystemanalyticsd.md)
