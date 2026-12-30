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

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/lockoutagent)

## Normal or not?

In the only published log, a 2022 manual run with Screen Time off, it wrote \\"ScreenTime is not enabled\\" and exited about one second after its first message.

## Is lockoutagent a virus?

The genuine lockoutagent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.lockoutagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/lockoutagent`.

## Can I disable lockoutagent?

**Supported way to turn it off.** System Settings \> Screen Time \> App & Website Activity (off) turns off Screen Time tracking, downtime and app limits. No source confirms that it stops lockoutagent from starting.

## What does lockoutagent do?

This launchd agent has entitlements for Screen Time, Screen Time settings, managed settings and device management policy, and in a 2022 manual run it requested policy for a list of app bundle IDs. Another entitlement names a Screen Time agent role in SkyLight, so it probably takes part in blocking app windows, but no source confirms this.

**Starts.** On demand.

**Connected with.** Screen Time.

**History.** Present since at least macOS 10.15 Catalina, where a list of launchd services includes com.apple.lockoutagent.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 8, among them protected system storage (3). They show what it may do, not what it does.

<details><summary>All 8 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.critical`
- `com.apple.rootless.storage.lockoutagent`
- `com.apple.rootless.storage.remotemanagementd`

**Other**

- `com.apple.private.dmd.policy`
- `com.apple.private.managed-settings.effective-read`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`
- `com.apple.private.skylight.screentime-agent`

</details>

## Files

- `/var/folders/<random>/<random>/0/com.apple.lockoutagent/Enable`: Per-user file, removed by the process in a 2022 log when Screen Time was not enabled. ([source](https://github.com/MacPass/MacPass/issues/1292))

## launchd jobs

- `com.apple.lockoutagent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.lockoutagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Deployment · Issue \#1292 · MacPass/MacPass](https://github.com/MacPass/MacPass/issues/1292) (GitHub, 2024-02-04): Shows log output from a manual run. The issue is off topic for MacPass and closed without an answer.

## What is missing

Why it gets busy, fixes specific to this process, what stops working without it, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about lockoutagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=lockoutagent%3A%20&process=lockoutagent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22lockoutagent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
