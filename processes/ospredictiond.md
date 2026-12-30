---
name: "ospredictiond"
summary: "Predicts operating system conditions, according to its man page, which does not say which ones."
summary_basis: documented
path: "/usr/libexec/ospredictiond"
kind: daemon
launchd_labels: ["com.apple.ospredictiond"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ospredictiond

Predicts operating system conditions, according to its man page, which does not say which ones.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about ospredictiond](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ospredictiond%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ospredictiond%3A%20&process=ospredictiond) |

## What it does

It runs as root, and its launchd job registers OSIntelligence services named battery, charging and lastlock, while its entitlements cover usage history, visited locations, calendars and Low Power Mode, so its predictions probably concern power and device use. One developer reports that the macOS 27.3 build registers the battery and charging services but never starts them, so the names alone do not prove that a Mac uses them.

**History.** The man page is dated December 6, 2021. No source found says which macOS version first included the daemon.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ospredictiond"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ospredictiond`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.3 to 2.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: calendars.
- **Entitlements:** 33, among them private user data (2), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.OSIntelligence`, `com.apple.OSIntelligence.battery`, `com.apple.OSIntelligence.charging`, `com.apple.OSIntelligence.lastlock`, `com.apple.usernotifications.delegate.com.apple.osintelligence.notifications`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.calendars`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `application-identifier`, `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.PerfPowerServices.data-donation`, `com.apple.PerfPowerServices.data-read`, `com.apple.PerfPowerServices.data-read-xpc`, `com.apple.cards.all-access`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.coremedia.cameraviewfinder`, `com.apple.das.private.usagepriorities`, `com.apple.duet.activityscheduler.allow`, `com.apple.locationd.activity`, `com.apple.locationd.effective_bundle`, `com.apple.microlocation.connection`, `com.apple.osintelligence.battery`, `com.apple.powerd.lowpowermode.allow`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.clpc.policy`, `com.apple.private.donotdisturb.state.request.client-identifiers`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.mobiletimerd`, `com.apple.private.ppm.superclient`, `com.apple.private.sleepd`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.proactive.eventtracker`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.trial.client`

</details>

## launchd jobs

- `com.apple.ospredictiond` (daemon): `/System/Library/LaunchDaemons/com.apple.ospredictiond.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [apply: drop two names from ospredictiond's job that it never opens](https://github.com/summythq/anathema/pull/537) (GitHub, 2026-12-24): Tests on a non-Apple PC of how dasd waits for a charging prediction; edits a system job, so not general advice.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss ospredictiond

Seen it use too much CPU, or know what is missing here? [Open an issue about ospredictiond](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ospredictiond%3A%20&process=ospredictiond) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ospredictiond%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ospredictiond.md)
