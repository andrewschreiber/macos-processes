---
name: "SidecarRelay"
summary: "Arbitrates between apps that use Sidecar, the feature that lets an iPad act as a second Mac display."
summary_basis: documented
path: "/usr/libexec/SidecarRelay"
kind: agent
launchd_labels: ["com.apple.sidecar-relay"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SidecarRelay

Arbitrates between apps that use Sidecar, the feature that lets an iPad act as a second Mac display.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/sidecarrelay)

## Why it gets busy

- Probably when a Sidecar session starts, runs or ends. No source found measures its CPU or network use. (inferred)

**Normal or not?** A running process does not show that Sidecar works: one user on macOS 26.6.2 saw the Mac's SidecarRelay keep running throughout repeated timeouts.

## What you can do

- If Sidecar fails to connect, check that both devices use the same Apple Account with two-factor authentication. Wireless use also needs Wi-Fi, Bluetooth and Handoff on, within 30 feet (10 meters). **Risk:** Also enables Handoff's other uses between your devices. ([support.apple.com](https://support.apple.com/102597), documented)
- For wireless Sidecar, first turn off internet sharing on the Mac and cellular sharing on the iPad. **Risk:** Devices using the shared connection go offline. ([support.apple.com](https://support.apple.com/102597), documented)
- For repeated "The device timed out" errors (-201) over USB, one user force-ended the iPad's SidecarRelay from the Mac with Xcode's devicectl, then reconnected. Steps are in the linked thread. **Risk:** Force-ends an iPad system process; needs Xcode and Developer Mode. The author calls it a recovery workaround, not a permanent fix. ([developer.apple.com](https://developer.apple.com/forums/thread/850713), reported)
- If the Mac firewall blocks all incoming connections, check whether that stops Sidecar. One admin allowed com.apple.sidecar-relay and com.apple.sidecar-display-agent. **Risk:** Opens the Mac to more incoming connections. The admin said it stopped working after a few days. ([community.jamf.com](https://community.jamf.com/general-discussions-2/allow-sidecar-through-block-all-incoming-connections-35359), reported)

## Is SidecarRelay a virus?

The genuine SidecarRelay is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.sidecar-relay"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/SidecarRelay`.

## Can I disable SidecarRelay?

- Probably Sidecar: the Mac could not start or keep a session. (inferred)

## What does SidecarRelay do?

This launchd agent runs as the logged-in user and offers the Mach services com.apple.sidecar-relay and com.apple.SpatialConnect.host, the latter unexplained in Apple's man page. Its entitlements cover remote display, companion device links and display control; a process with the same name and path also runs on the iPad, so check which device a report or log is about.

**Starts.** On demand.

**Connected with.** Sidecar (iPad as a second display), System Settings \> Displays \> Add Display, Control Center \> Screen Mirroring.

**History.** The man page is dated April 1, 2018. Sidecar requires macOS Catalina 10.15 or later, according to Apple.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 14, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.SpatialConnect.host`, `com.apple.sidecar-relay`.
- **Network:** Sidecar links the Mac to a nearby iPad over Wi-Fi and Bluetooth, or USB. This process probably takes part, as it has peer-to-peer Wi-Fi entitlements and uses the Rapport framework. No source found shows it contacting internet servers.

<details><summary>All 14 entitlements</summary>

**Network and iCloud**

- `com.apple.private.network.socket-delegate`

**Other**

- `com.apple.CompanionLink`
- `com.apple.RemoteDisplay`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.accounts.idms.fullaccess`
- `com.apple.application-identifier`
- `com.apple.private.SkyLight.displaycontrol`
- `com.apple.private.spatialconnect.privileged`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.wifi.events`
- `com.apple.wifi.events.private`
- `com.apple.wifi.manager-access`
- `com.apple.wifi.peer_traffic_registration`
- `com.apple.wifip2pd`

</details>

## launchd jobs

- `com.apple.sidecar-relay` (agent): `/System/Library/LaunchAgents/com.apple.sidecar-relay.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Recurring Sidecar timeout (-201) on macOS/iPadOS 26.6.2; terminating iPad SidecarRelay restores connectivity](https://developer.apple.com/forums/thread/850713) (Apple Developer Forums, 2026): Exact commands, test results and limits of a workaround that restored Sidecar three times.
2. [Sidecar not working with iMacPro1,1 on machines without iGPU](https://github.com/acidanthera/bugtracker/issues/589) (GitHub, 2019-11-30): SidecarRelay errors in the unified log during a failed session on unsupported hardware.

## What is missing

A supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about SidecarRelay](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SidecarRelay%3A%20&process=SidecarRelay) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SidecarRelay%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
