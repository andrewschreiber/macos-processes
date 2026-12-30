---
name: "lockoutagent"
summary: "Probably helps enforce Screen Time and managed app restrictions by checking which apps policy allows. Apple does not describe it publicly."
summary_basis: inferred
path: "/System/Library/CoreServices/lockoutagent"
kind: agent
launchd_labels: ["com.apple.lockoutagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# lockoutagent

Probably helps enforce Screen Time and managed app restrictions by checking which apps policy allows. Apple does not describe it publicly.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Screen Time |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about lockoutagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22lockoutagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=lockoutagent%3A%20&process=lockoutagent) |

## What it does

This launchd agent has entitlements for Screen Time, Screen Time settings, managed settings and device management policy, and in a 2022 manual run it requested policy for a list of app bundle IDs. Another entitlement names a Screen Time agent role in SkyLight, so it probably takes part in blocking app windows, but no source confirms this.

**History.** Present since at least macOS 10.15 Catalina, where a list of launchd services includes com.apple.lockoutagent.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.lockoutagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/lockoutagent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Supported way to turn it off.** System Settings \> Screen Time \> App & Website Activity (off) turns off Screen Time tracking, downtime and app limits. No source confirms that it stops lockoutagent from starting.

## Why it gets busy

**Normal or not?** In the only published log, a 2022 manual run with Screen Time off, it wrote \\"ScreenTime is not enabled\\" and exited about one second after its first message.

## What it can reach

- **Entitlements:** 8, among them protected system storage (3). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.critical`, `com.apple.rootless.storage.lockoutagent`, `com.apple.rootless.storage.remotemanagementd`

**Other:** `com.apple.private.dmd.policy`, `com.apple.private.managed-settings.effective-read`, `com.apple.private.screen-time`, `com.apple.private.screen-time-settings`, `com.apple.private.skylight.screentime-agent`

</details>

## Files

- `/var/folders/<random>/<random>/0/com.apple.lockoutagent/Enable`: Per-user file, removed by the process in a 2022 log when Screen Time was not enabled. ([source](https://github.com/MacPass/MacPass/issues/1292))

## launchd jobs

- `com.apple.lockoutagent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.lockoutagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Deployment · Issue \#1292 · MacPass/MacPass](https://github.com/MacPass/MacPass/issues/1292) (GitHub, 2024-02-04): Shows log output from a manual run. The issue is off topic for MacPass and closed without an answer.

## Not known yet

- Result of removing it
- What stops working without it
- Why it gets busy
- Fixes specific to this process
- What it connects to

## Discuss lockoutagent

Seen it use too much CPU, or know what is missing here? [Open an issue about lockoutagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=lockoutagent%3A%20&process=lockoutagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22lockoutagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/lockoutagent.md)
