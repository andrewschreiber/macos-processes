---
name: "SidecarDisplayAgent"
summary: "Provides the virtual display that Sidecar uses when an iPad is a second screen for the Mac."
summary_basis: documented
path: "/usr/libexec/SidecarDisplayAgent"
kind: agent
launchd_labels: ["com.apple.sidecar-display-agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SidecarDisplayAgent

Provides the virtual display that Sidecar uses when an iPad is a second screen for the Mac.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Sidecar, Screen Mirroring to an iPad, System Settings \> Displays, when an iPad is connected |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about SidecarDisplayAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SidecarDisplayAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SidecarDisplayAgent%3A%20&process=SidecarDisplayAgent) |

## What it does

Apple's man page calls this launchd agent, run for the logged-in user, the Sidecar Virtual Display Service. It also links Apple's Universal Control framework, but no source found explains why.

**History.** The man page is dated October 1, 2018. Sidecar requires macOS Catalina 10.15 or later, and a user's log shows this process on 10.15.1 in November 2019.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.sidecar-display-agent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/SidecarDisplayAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably Sidecar: the iPad could not extend or mirror the Mac desktop. (inferred)

## Why it gets busy

- An active Sidecar session. One user's logs show the agent setting a 60 frames per second stream on connection. ([reported](https://github.com/waydabber/BetterDisplay/discussions/5609))
- Toggling the Sidecar sidebar or Touch Bar. A developer reports that this sets a new layout mode, and that sidebar toggles recreate the virtual display. ([reported](https://github.com/Game-5040/sidecar-fit-macos))

**Normal or not?** Its presence does not mean that an iPad is connected; check the display list for that. On macOS 27.2, a user and an app developer found that it keeps running after Sidecar has been used once, and report that launchd restarts it within seconds if ended.

## What you can do

- If Sidecar fails while the Mac firewall blocks all incoming connections, allow com.apple.sidecar-display-agent and com.apple.sidecar-relay in the firewall. **Risk:** Opens the firewall to both services. The admin who reported it said Sidecar stopped again after a few days. ([reported](https://community.jamf.com/general-discussions-2/allow-sidecar-through-block-all-incoming-connections-35359))

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events, sending keyboard and mouse events.
- **Entitlements:** 13, among them private user data (1), kernel and hardware (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.sidecar-display-agent`.
- **Network:** Sidecar connects to the iPad by USB or wirelessly within 10 meters (30 feet), which requires Bluetooth, Wi-Fi and Handoff. No source found lists the ports or hosts this process uses.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Kernel and hardware:** `com.apple.hid.manager.user-access-device`, `com.apple.private.hid.client.event-dispatch`, `com.apple.private.hid.client.event-monitor`

**Other:** `com.apple.iohideventsystem.server`, `com.apple.mediacontinuitykit.coex`, `com.apple.private.airplay.mangrove.client`, `com.apple.private.audio.interprocess-tap`, `com.apple.private.ensemble`, `com.apple.private.rtcreportingd`, `com.apple.private.screencapturekit.suppress-screen-indicator`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.videoconference.allow-conferencing`

</details>

## launchd jobs

- `com.apple.sidecar-display-agent` (agent): `/System/Library/LaunchAgents/com.apple.sidecar-hid-relay.plist`

## Security history

- [CVE-2024-44145](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: An attacker with physical access to a macOS device with Sidecar enabled may be able to bypass the Lock Screen. Apple names the component Sidecar, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[Bug\] AWDL Helper 因后台常驻的 SidecarDisplayAgent 进程误判，导致未连接随航时也持续跳过](https://github.com/skyhua0224/moonlight-macos-enhanced/issues/134) (GitHub, 2026-11-25): Shows that the agent outlasts Sidecar sessions, and why apps should check the display list. In Chinese.
2. [On using (and documenting) Sidecar at 120hz with the virtual display trick](https://github.com/waydabber/BetterDisplay/discussions/5609) (GitHub): Measures Sidecar frame rates on macOS 27.2.1 and explains the stream's limit.
3. [sidecar-fit-macos](https://github.com/Game-5040/sidecar-fit-macos) (GitHub): Explains Sidecar blur and letterboxing on macOS 26 Hackintosh systems, step by step.
4. [Sidecar not working with iMacPro1,1 on machines without iGPU](https://github.com/acidanthera/bugtracker/issues/589) (GitHub, 2019-11-30): Agent, SidecarRelay and avconferenced logs from a failed Hackintosh session.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss SidecarDisplayAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about SidecarDisplayAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SidecarDisplayAgent%3A%20&process=SidecarDisplayAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SidecarDisplayAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sidecardisplayagent.md)
