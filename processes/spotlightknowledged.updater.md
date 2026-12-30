---
name: "spotlightknowledged.updater"
summary: "Updates the \"knowledge\" macOS uses for Spotlight search enhancements, running in the background as the logged-in user."
summary_basis: reported
path: "/usr/libexec/spotlightknowledged.updater"
kind: agent
launchd_labels: ["com.apple.spotlightknowledged.updater"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# spotlightknowledged.updater

Updates the "knowledge" macOS uses for Spotlight search enhancements, running in the background as the logged-in user.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Spotlight |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about spotlightknowledged.updater](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22spotlightknowledged.updater%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=spotlightknowledged.updater%3A%20&process=spotlightknowledged.updater) |

## What it does

A second service name and an entitlement of its per-user launchd agent refer to CacheDelete, so it probably takes part in clearing purgeable data. Its entitlements also cover Spotlight storage, Core Spotlight search and Apple's private intelligence platform, but Apple does not publicly explain their use.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.spotlightknowledged.updater"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/spotlightknowledged.updater`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 19 MB |
| CPU time, idle desktop | 0.13 s in 30 minutes, 168.54 s in the first hour after startup |
| Wakeups, idle desktop | 20 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Processes that look up the Mach service com.apple.spotlightknowledged, which this job registers, would probably fail to connect. (inferred)
- Spotlight's knowledge data would probably stop being updated. (inferred)

## Why it gets busy

- Scheduled Spotlight knowledge work. Howard Oakley lists parts of com.apple.spotlightknowledged, but not the updater by name, among Core Spotlight background services, some not allowed on battery. ([reported](https://eclecticlight.co/2025/01/27/does-your-macbook-pro-or-air-need-a-lunchbreak/))
- Unexplained activity on macOS Tahoe: one M1 MacBook Pro user saw about 40% CPU, briefly 89%, with no cause found. ([reported](https://eclecticlight.co/2026/06/26/what-to-do-with-a-hot-mac/))

## What it can reach

- **Entitlements:** 38, among them protected system storage (1), credentials and keys (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.spotlightknowledged`, `com.apple.spotlightknowledged.updater.cachedelete`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.spotlight`

**Credentials and keys:** `com.apple.keystore.allow.background-processing-assertions`

**Kernel and hardware:** `com.apple.private.iokit.powersource-control`

**Other:** `com.apple.TextUnderstanding.DocumentUnderstandingHarvesting`, `com.apple.apfs.unlock`, `com.apple.application-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.filederivatives.derive`, `com.apple.intelligenceplatform.View`, `com.apple.mobileassetd.v2`, `com.apple.private.CacheDelete`, `com.apple.private.agentmanager.client.itemStatus`, `com.apple.private.cascade.donation-requester`, `com.apple.private.ciphermld.allow`, `com.apple.private.corepersonalization.client.graphEmbedding`, `com.apple.private.corespotlight.allowcarplayapps`, `com.apple.private.corespotlight.allownotifications`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.corespotlight.sender`, `com.apple.private.generativesearch.client.index`, `com.apple.private.generativesearch.client.salientpostings`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.private.spotlight.openjournal`, `com.apple.private.spotlight.search.internal`, `com.apple.private.suggestions.spotlightknowledged`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.mach-register.global-name`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.spotlight.entitledattributes`, `com.apple.spotlight.search`, `com.apple.tailspin.dump-output`, `com.apple.trial.client`

</details>

## launchd jobs

- `com.apple.spotlightknowledged.updater` (agent): `/System/Library/LaunchAgents/com.apple.spotlightknowledged.updater.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [trim-s1.list: note why spotlightknowledged must stay enabled](https://github.com/Scion-Project/scion-kernel/pull/579) (GitHub, 2026-12-11): Covers iOS 27, not macOS. Settings lookups failed while the service was disabled; a timing bug explained the rapid retries.
2. [What to do with a hot Mac](https://eclecticlight.co/2026/06/26/what-to-do-with-a-hot-mac/) (The Eclectic Light Company, 2026-06-26): Comments include a user's high CPU report and Howard Oakley's reply on what the process does.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss spotlightknowledged.updater

Seen it use too much CPU, or know what is missing here? [Open an issue about spotlightknowledged.updater](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=spotlightknowledged.updater%3A%20&process=spotlightknowledged.updater) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22spotlightknowledged.updater%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/spotlightknowledged.updater.md)
