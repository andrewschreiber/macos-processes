---
name: "CoreLocationAgent"
summary: "Shows the prompts asking whether an app, daemon or widget may use your Mac's location."
summary_basis: documented
path: "/System/Library/CoreServices/CoreLocationAgent.app/Contents/MacOS/CoreLocationAgent"
kind: agent
launchd_labels: ["com.apple.CoreLocationAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CoreLocationAgent

Shows the prompts asking whether an app, daemon or widget may use your Mac's location.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/corelocationagent)

## Why it gets busy

- An app, daemon or widget asks to use location, and locationd launches the agent. ([unix.com](https://www.unix.com/man-page/mojave/8/corelocationagent/), documented)

## What you can do

- To change an earlier answer, turn the app on or off in System Settings \> Privacy & Security \> Location Services. **Risk:** An app you turn off loses location access, and macOS asks again when it next tries to use it. ([support.apple.com](https://support.apple.com/guide/mac-help/allow-apps-to-see-the-location-of-your-mac-mh35873/mac), documented)
- If your app uses the hardened runtime and no prompt appears, check that it is signed with the com.apple.security.personal-information.location entitlement. In one reported case, locationd logged that it did not send the prompt request without it. **Risk:** The app must be signed again. One project's report, on macOS 26.5.2. ([github.com](https://github.com/Marssmart/command-center/pull/22), reported)

## Is CoreLocationAgent a virus?

The genuine CoreLocationAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CoreLocationAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/CoreLocationAgent.app/Contents/MacOS/CoreLocationAgent`.

## Can I disable CoreLocationAgent?

- Location prompts would probably not appear, so apps not yet approved could not get permission that way. (inferred)

**Supported way to turn it off.** System Settings \> Privacy & Security \> Location Services

## What does CoreLocationAgent do?

It runs as the logged-in user, while locationd obtains the location data. Location permission is handled by locationd, not by TCC, the system behind most other privacy prompts.

**Starts.** On demand.

**Connected with.** Location Services, Location permission prompts, Privacy & Security settings.

**History.** Its man page, dated July 6, 2017, was already in macOS Mojave. Its build number changed in macOS 13.5, the update in which the Location Services list lost its apps.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 17. They show what it may do, not what it does.
- **Mach services:** `com.apple.CoreLocation.agent`.

<details><summary>All 17 entitlements</summary>

**Other**

- `com.apple.CoreLocation.PrivateMode`
- `com.apple.locationd.authorizeapplications`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.integritycheck`
- `com.apple.locationd.mock_testing`
- `com.apple.locationd.simulation`
- `com.apple.locationd.spectator`
- `com.apple.locationd.status`
- `com.apple.private.AuthorizationServices`
- `com.apple.private.admin.writeconfig`
- `com.apple.private.locationd.corelocationagent`
- `com.apple.private.notificationcenterui.tcc`
- `com.apple.wifi.events.private`
- `com.apple.wifi.priority.id`
- `com.apple.wifi.priority.internal`
- `com.apple.wifi.scan`
- `com.apple.wifi.set_power`

</details>

## Files

- `/var/db/locationd/clients.plist`: Lists the apps and other software that could access location data. It belongs to locationd, and clearing it would affect many system services, including Find My and Activation Lock. ([source](https://eclecticlight.co/2025/03/07/managing-access-to-location-information/))

## launchd jobs

- `com.apple.CoreLocationAgent` (agent): `/System/Library/LaunchAgents/com.apple.CoreLocationAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Make Wi-Fi scanning work: Location prompt, entitlement, scan status](https://github.com/Marssmart/command-center/pull/22) (github.com, 2026-11-22): Shows the locationd log message for a prompt that never appeared, and the missing entitlement.
2. [What Location Services do in macOS](https://eclecticlight.co/2026/06/01/what-location-services-do-in-macos/) (eclecticlight.co, 2026-06-01): Explains how the agent, locationd and clients.plist fit together, and why tccutil does not apply.
3. [Managing access to location information](https://eclecticlight.co/2025/03/07/managing-access-to-location-information/) (eclecticlight.co, 2025-03-07): Covers the location controls and the risk of clearing the locationd database.

## What is missing

How to tell normal work from a problem, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about CoreLocationAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CoreLocationAgent%3A%20&process=CoreLocationAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CoreLocationAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
