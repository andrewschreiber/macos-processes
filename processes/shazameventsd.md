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

macOS 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/shazameventsd)

## Is shazameventsd a virus?

The genuine shazameventsd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.shazameventsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ShazamEvents.framework/shazameventsd`.

## What does shazameventsd do?

It is a launchd agent that runs as the logged-in user, reached through the Mach service com.apple.shazameventsd; the man page says users cannot use it directly. Its entitlements include private access to Apple's media services, which suggests that it exchanges data with Apple's servers.

**Starts.** On demand.

**Connected with.** Shazam.

**History.** The third-party mac-os-debloat project lists its launchd job among services that macOS 27 has and macOS 26 does not; Apple has not confirmed this. The man page is dated November 9, 2020.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.8 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.18 s in the first hour after startup |
| Wakeups, idle desktop | 57 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 6, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.shazameventsd`.
- **Network:** Its entitlements allow outgoing connections. One firewall project's log shows it asking for apple-relay.cloudflare.com, which the project calls a relay, three times from November 6, 2026. The purpose is not known.

<details><summary>All 6 entitlements</summary>

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `adi-client`
- `application-identifier`
- `com.apple.private.applemediaservices`
- `com.apple.security.exception.mach-lookup.global-name`
- `fairplay-client`

</details>

## launchd jobs

- `com.apple.shazameventsd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.shazameventsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about shazameventsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=shazameventsd%3A%20&process=shazameventsd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22shazameventsd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
