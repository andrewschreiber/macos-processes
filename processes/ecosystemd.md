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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Rosetta and Intel-based apps (probable, from its service names), Warnings about unsupported apps (probable, from its service names) |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about ecosystemd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ecosystemd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ecosystemd%3A%20&process=ecosystemd) |

## What it does

Started by launchd as root, it can inform the user through ecosystemagent, according to its man page. Its launchd job registers services named for Rosetta, supported Rosetta usage, unsupported apps and deprecation warnings, so it probably plays a part in Intel app warnings, but no source found says so directly.

**History.** The man page says it first appeared in macOS 16, a number Apple never released; macOS 26 Tahoe followed macOS 15.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ecosystemd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/Ecosystem.framework/Support/ecosystemd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.ecosystemd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Notices that ecosystemagent shows for this daemon would probably not appear. ([inferred](https://manp.gs/mac/8/ecosystemagent))

## Why it gets busy

- An app uses functionality that the daemon tracks; the man page does not list which. ([documented](https://manp.gs/mac/8/ecosystemd))
- Probably when an Intel-based app opens through Rosetta, given the daemon's Rosetta usage services. (inferred)

## What it can reach

- **Entitlements:** 6. They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.ecosystem.daemon.supportedrosettausage`, `com.apple.ecosystem.daemon.unsupported-apps`, `com.apple.ecosystem.database`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.duet.activityscheduler.allow`, `com.apple.gamepolicyd.app.privileged`, `com.apple.private.ecosystem.notifications`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.trial.client`

</details>

## Management profile keys

- `allowRosettaUsageAwareness`: Controls the notices shown when users open apps that need Rosetta, from macOS 26.4. Apple does not name ecosystemd here; the link is inferred from its service names. ([source](https://support.apple.com/en-us/124963))

## launchd jobs

- `com.apple.ecosystemd` (daemon): `/System/Library/LaunchDaemons/com.apple.ecosystemd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [ECOSYSTEMAGENT(8)](https://manp.gs/mac/8/ecosystemagent) (manp.gs, 2025-02-06): Man page of the companion process that shows this daemon's messages.

## Not known yet

- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss ecosystemd

Seen it use too much CPU, or know what is missing here? [Open an issue about ecosystemd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ecosystemd%3A%20&process=ecosystemd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ecosystemd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ecosystemd.md)
