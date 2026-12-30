---
name: "PowerUIAgent"
summary: "Manages battery charging. Developers of battery tools report that it applies the macOS charge limit."
summary_basis: reported
path: "/usr/libexec/PowerUIAgent"
kind: daemon
launchd_labels: ["com.apple.PowerUIAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PowerUIAgent

Manages battery charging. Developers of battery tools report that it applies the macOS charge limit.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Charge Limit, Optimized Battery Charging, Battery settings, Low Power Mode notifications |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about PowerUIAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PowerUIAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PowerUIAgent%3A%20&process=PowerUIAgent) |

## What it does

It is a root daemon started by launchd. It offers a Mach service named com.apple.powerui.smartChargeManager, and its entitlements cover battery charging and power source control. User logs show it accepting charge limit requests and deciding when to ignore the limit during battery calibration. Its service names also cover notifications for smart charging and Low Power Mode, so it probably handles those alerts.

**History.** Apple says Optimized Battery Charging needs macOS Big Sur 11 or later, and Charge Limit needs macOS Tahoe 26.4 or later and Apple silicon. No source found says when the process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.PowerUIAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/PowerUIAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.8 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.PowerUIAgent`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Probably Optimized Battery Charging and charge limit changes, because the process provides the smart charging service. (inferred)
- Probably smart charging and Low Power Mode notifications, because its launchd job registers their services. (inferred)

**Supported way to turn it off.** System Settings \> Battery \> info button next to Charging (or Battery Health): turn off Optimized Battery Charging, or set Charge Limit to 100%. This does not control the process itself.

## Why it gets busy

**Normal or not?** Even with a charge limit, an occasional charge to 100% is normal; Apple says it keeps charge estimates accurate. So is stopping within a few percentage points of the limit.

## What you can do

- If charging is on hold or stops at the limit and you need a full battery, choose Charge to Full Now from the battery status menu. **Risk:** More time at full charge, which the feature is meant to reduce. ([documented](https://support.apple.com/102338))
- If AlDente is older than 1.40 and the Mac stays at 100% for over an hour after macOS calibrates the battery, its developers suggest reconnecting the power adapter. **Risk:** Stopgap for an AlDente bug. Do not unplug during calibration. macOS can calibrate again, and some replacement batteries repeat it. ([reported](https://github.com/AppHouseKitchen/AlDente-Battery_Care_and_Monitoring/issues/1846))

## What it can reach

- **Privacy:** Apple lets it use without asking you: calendars.
- **Entitlements:** 42, among them private user data (2), protected system storage (1), kernel and hardware (6). They show what it may do, not what it does.
- **Mach services:** `com.apple.powerui.bdcdata`, `com.apple.powerui.smartChargeManager`, `com.apple.usernotifications.delegate.com.apple.powerui.lowpowermode`, `com.apple.usernotifications.delegate.com.apple.powerui.smartcharging`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.calendars`

**Protected system storage:** `com.apple.rootless.storage.triald`

**Kernel and hardware:** `com.apple.private.iokit.battery-gauging-mitigation`, `com.apple.private.iokit.charging-iconography`, `com.apple.private.iokit.limitedpower-wakerequest`, `com.apple.private.iokit.powersource-control`, `com.apple.private.iokit.soc-limit`, `com.apple.security.iokit-user-client-class`

**Other:** `application-identifier`, `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.CoreRoutine.Prediction`, `com.apple.PerfPowerServices.data-donation`, `com.apple.avfoundation.allow-system-wide-context`, `com.apple.bluetooth.system`, `com.apple.bulletinboard.dataprovider`, `com.apple.cards.all-access`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.coreduetd.people`, `com.apple.griddata.allow`, `com.apple.locationd.effective_bundle`, `com.apple.microlocation.connection`, `com.apple.osintelligence.battery`, `com.apple.osintelligence.charging`, `com.apple.powerd.lowpowermode.allow`, `com.apple.private.accessories.showallconnections`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.mobilestoredemo.enabledemo`, `com.apple.private.mobiletimerd`, `com.apple.private.powersource-read`, `com.apple.private.powersource-write`, `com.apple.private.sleepd`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.proactive.eventtracker`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.ts.springboard-services`, `com.apple.springboard.opensensitiveurl`, `com.apple.trial.client`

</details>

## Files

- `com.apple.smartcharging.topoffprotection (preference domain)`: Reported to hold the charge limit value that PowerUIAgent reads; the source gives no path. ([source](https://github.com/tyldra/chargectl))

## launchd jobs

- `com.apple.PowerUIAgent` (daemon): `/System/Library/LaunchDaemons/com.apple.PowerUIAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS battery calibration overrides the charge limit (Issue \#1846)](https://github.com/AppHouseKitchen/AlDente-Battery_Care_and_Monitoring/issues/1846) (GitHub, 2026-10-07): Logs from several users explain why macOS can charge to 100% despite a limit.
2. [Pro 1.40.3 / macOS 27.3: limit lost after shutting down unplugged](https://github.com/AppHouseKitchen/AlDente-Battery_Care_and_Monitoring/issues/1886) (GitHub, 2026-12-21): Timestamped logs of a third-party app setting and clearing the limit on 27.3.
3. [Soglia: menu bar app built on the macOS charge limit](https://github.com/cpibia/Soglia) (GitHub, 2026): Developer notes on an app that sets the charge limit, which PowerUIAgent and the SMC firmware enforce.
4. [chargectl: Battery charge limiter for Mac](https://github.com/tyldra/chargectl) (GitHub, 2026): Describes how a third-party tool talks to the process and warns that these private interfaces can change.

## Not known yet

- Why it gets busy
- What it connects to

## Discuss PowerUIAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about PowerUIAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PowerUIAgent%3A%20&process=PowerUIAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PowerUIAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/poweruiagent.md)
