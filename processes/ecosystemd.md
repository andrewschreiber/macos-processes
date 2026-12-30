---
name: "ecosystemd"
summary: "Tracks when apps use certain macOS functionality, can have the user notified, and collects information Apple uses to improve products."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/Ecosystem.framework/Support/ecosystemd"
kind: daemon
launchd_labels: ["com.apple.ecosystemd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ecosystemd

Tracks when apps use certain macOS functionality, can have the user notified, and collects information Apple uses to improve products.

macOS 26, 27 · Seen on a Mac, not yet in a VM · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/ecosystemd)

## Why it gets busy

- An app uses functionality that the daemon tracks; the man page does not list which. ([manp.gs](https://manp.gs/mac/8/ecosystemd), documented)
- Probably when an Intel-based app opens through Rosetta, given the daemon's Rosetta usage services. (inferred)

## Is ecosystemd a virus?

The genuine ecosystemd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ecosystemd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/Ecosystem.framework/Support/ecosystemd`.

## Can I disable ecosystemd?

- Notices that ecosystemagent shows for this daemon would probably not appear. ([manp.gs](https://manp.gs/mac/8/ecosystemagent), inferred)

**`launchctl disable`** (`com.apple.ecosystemd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does ecosystemd do?

Started by launchd as root, it can inform the user through ecosystemagent, according to its man page. Its launchd job registers services named for Rosetta, supported Rosetta usage, unsupported apps and deprecation warnings, so it probably plays a part in Intel app warnings, but no source found says so directly.

**Starts.** On demand.

**Connected with.** Rosetta and Intel-based apps (probable, from its service names), Warnings about unsupported apps (probable, from its service names).

**History.** The man page says it first appeared in macOS 16, a number Apple never released; macOS 26 Tahoe followed macOS 15.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 26, 27)

## What it can reach

- **Entitlements:** 6. They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.ecosystem.daemon.supportedrosettausage`, `com.apple.ecosystem.daemon.unsupported-apps`, `com.apple.ecosystem.database`.

<details><summary>All 6 entitlements</summary>

**Other**

- `com.apple.duet.activityscheduler.allow`
- `com.apple.gamepolicyd.app.privileged`
- `com.apple.private.ecosystem.notifications`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.security.application-groups`
- `com.apple.trial.client`

</details>

## Management profile keys

- `allowRosettaUsageAwareness`: Controls the notices shown when users open apps that need Rosetta, from macOS 26.4. Apple does not name ecosystemd here; the link is inferred from its service names. ([source](https://support.apple.com/en-us/124963))

## launchd jobs

- `com.apple.ecosystemd` (daemon): `/System/Library/LaunchDaemons/com.apple.ecosystemd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [ECOSYSTEMAGENT(8)](https://manp.gs/mac/8/ecosystemagent) (manp.gs, 2025-02-06): Man page of the companion process that shows this daemon's messages.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about ecosystemd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ecosystemd%3A%20&process=ecosystemd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ecosystemd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
