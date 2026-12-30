---
name: "navd"
summary: "Works out when to leave for a calendar event from your location, the event's location and traffic."
summary_basis: documented
path: "/System/Library/CoreServices/navd"
kind: agent
launchd_labels: ["com.apple.navd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# navd

Works out when to leave for a calendar event from your location, the event's location and traffic.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/navd)

## Why it gets busy

- Probably when upcoming calendar events have a location, because it must estimate travel time. (inferred)
- One user on High Sierra named navd as a frequent trigger of locationd Wi-Fi scans, which continued after force quitting navd and turning off Location Services. ([discussions.apple.com](https://web.archive.org/web/20261116211407/https://discussions.apple.com/thread/8280552), reported, not rechecked)

## What you can do

- In Calendar \> Settings \> Alerts, deselect Time to Leave. **Risk:** No notifications of when to leave for events with a map. Apple does not say this stops navd. ([support.apple.com](https://support.apple.com/guide/calendar/icl40727/mac), documented)

## Is navd a virus?

The genuine navd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.navd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/navd`.

## Can I disable navd?

- Time to Leave notifications in Calendar would probably stop. (inferred)

**Supported way to turn it off.** Calendar \> Settings \> Alerts \> Time to Leave

## What does navd do?

Apple's man page, dated 2017, calls it the Time to Leave Daemon and says only Calendar should use it, but it links the private Navigation and MapsSupport frameworks, so it may do more Maps work. It is a per-user launchd agent that is kept alive, so seeing it while Calendar is closed is expected.

**Starts.** Restarted under conditions.

**Connected with.** Calendar: Time to Leave alerts, Maps: directions preference used for the travel estimate.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 13, among them protected system storage (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.navd`.
- **Network:** It is entitled to make outgoing connections, probably to Apple's Maps services for traffic and routes. No source found lists the servers.

<details><summary>All 13 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.navd`

**Network and iCloud**

- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`

**Other**

- `com.apple.CommCenter.fine-grained`
- `com.apple.MapsSupport.MapsDaemon`
- `com.apple.developer.maps`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.spectator`
- `com.apple.locationd.usage_oracle`
- `com.apple.mobile.deleted.AllowFreeSpace`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.security.exception.files.absolute-path.read-only`

</details>

## launchd jobs

- `com.apple.navd` (agent): `/System/Library/LaunchAgents/com.apple.navd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [navd(8)](https://manp.gs/mac/8/navd) (manp.gs, 2017-05-09): Online copy of Apple's man page for macOS 27.3.

## What is missing

How to tell normal work from a problem, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about navd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=navd%3A%20&process=navd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22navd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
