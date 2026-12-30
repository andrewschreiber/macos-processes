---
name: "shazameventsd"
summary: "Manages Shazam Events services, according to its man page; Apple does not explain what those services are."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/ShazamEvents.framework/shazameventsd"
kind: agent
launchd_labels: ["com.apple.shazameventsd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# shazameventsd

Manages Shazam Events services, according to its man page; Apple does not explain what those services are.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Shazam |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about shazameventsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22shazameventsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=shazameventsd%3A%20&process=shazameventsd) |

## What it does

It is a launchd agent that runs as the logged-in user, reached through the Mach service com.apple.shazameventsd; the man page says users cannot use it directly. Its entitlements include private access to Apple's media services, which suggests that it exchanges data with Apple's servers.

**History.** The third-party mac-os-debloat project lists its launchd job among services that macOS 27 has and macOS 26 does not; Apple has not confirmed this. The man page is dated November 9, 2020.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.shazameventsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ShazamEvents.framework/shazameventsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.8 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.18 s in the first hour after startup |
| Wakeups, idle desktop | 57 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 6, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.shazameventsd`.
- **Network:** Its entitlements allow outgoing connections. One firewall project's log shows it asking for apple-relay.cloudflare.com, which the project calls a relay, three times from November 6, 2026. The purpose is not known.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `adi-client`, `application-identifier`, `com.apple.private.applemediaservices`, `com.apple.security.exception.mach-lookup.global-name`, `fairplay-client`

</details>

## launchd jobs

- `com.apple.shazameventsd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.shazameventsd.plist`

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
- Its files on disk

## Discuss shazameventsd

Seen it use too much CPU, or know what is missing here? [Open an issue about shazameventsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=shazameventsd%3A%20&process=shazameventsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22shazameventsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/shazameventsd.md)
