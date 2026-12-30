---
name: "spotlightknowledged"
summary: "Does background work for Spotlight's \"knowledge\" features, beyond the plain file index, including requesting text processing of images during indexing."
summary_basis: reported
path: "/System/Library/Frameworks/CoreSpotlight.framework/spotlightknowledged"
kind: agent
launchd_labels: ["com.apple.spotlightknowledged"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# spotlightknowledged

Does background work for Spotlight's "knowledge" features, beyond the plain file index, including requesting text processing of images during indexing.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Spotlight search, Search for text inside images |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about spotlightknowledged](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22spotlightknowledged%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=spotlightknowledged%3A%20&process=spotlightknowledged) |

## What it does

Part of Apple's Core Spotlight framework, it runs as the logged-in user and has no man page. Howard Oakley of The Eclectic Light Company lists its activities as com.apple.corespotlight.knowledge, with subtasks for inference, journals and updates; in his macOS 27 log, spotlightknowledged.importer sends text requests to the media analysis service, and text embeddings are generated for the same request.

**History.** Already present in macOS 15.1 in November 2024; users reported very high memory use on macOS 26.0 and 26.1.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.spotlightknowledged"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreSpotlight.framework/spotlightknowledged`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 4 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably search by meaning and for text in newly added images. ([inferred](https://eclecticlight.co/2026/10/20/how-spotlight-indexes-in-golden-gate/))

## Why it gets busy

- New image files are being indexed, with text processing requested at background priority. ([reported](https://eclecticlight.co/2026/10/20/how-spotlight-indexes-in-golden-gate/))
- A laptop is connected to power, which several of its activities wait for. ([reported](https://eclecticlight.co/2025/01/27/does-your-macbook-pro-or-air-need-a-lunchbreak/))
- The Mac has just started up, as seen on macOS 15.1. ([reported](https://eclecticlight.co/2024/11/17/last-week-on-my-mac-health-efficiency/))
- The Mac wakes from sleep. One user on macOS 26.1 saw its memory grow to 30 to 45 GB after each sleep. (reported)

**Normal or not?** A long burst of activity after startup is probably normal, and Activity Monitor's CPU figure can overstate it by ignoring the low clock speed of Efficiency cores. Memory that grows to tens of gigabytes and is not released matches user reports of a problem on macOS 26.

## What you can do

- Reindex the disk. In System Settings \> Spotlight, click Search Privacy, add the disk, wait a few seconds, remove it, then click Done. **Risk:** Indexing can take hours or even days, depending on data; search results may be incomplete until it ends. ([documented](https://support.apple.com/en-us/102321))
- If its memory use is very large after sleep, force quit it in Activity Monitor. **Risk:** Interrupts current work; temporary. The user who reported it had to repeat it after each wake. (reported)

## What it can reach

- **Entitlements:** 38, among them protected system storage (1), credentials and keys (1), kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.spotlight`

**Credentials and keys:** `com.apple.keystore.allow.background-processing-assertions`

**Kernel and hardware:** `com.apple.private.iokit.powersource-control`

**Other:** `com.apple.TextUnderstanding.DocumentUnderstandingHarvesting`, `com.apple.apfs.unlock`, `com.apple.application-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.filederivatives.derive`, `com.apple.intelligenceplatform.View`, `com.apple.mobileassetd.v2`, `com.apple.private.CacheDelete`, `com.apple.private.agentmanager.client.itemStatus`, `com.apple.private.cascade.donation-requester`, `com.apple.private.ciphermld.allow`, `com.apple.private.corepersonalization.client.graphEmbedding`, `com.apple.private.corespotlight.allowcarplayapps`, `com.apple.private.corespotlight.allownotifications`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.corespotlight.sender`, `com.apple.private.generativesearch.client.index`, `com.apple.private.generativesearch.client.salientpostings`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.private.spotlight.openjournal`, `com.apple.private.spotlight.search.internal`, `com.apple.private.suggestions.spotlightknowledged`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.mach-register.global-name`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.spotlight.entitledattributes`, `com.apple.spotlight.search`, `com.apple.tailspin.dump-output`, `com.apple.trial.client`

</details>

## launchd jobs

- `com.apple.spotlightknowledged` (agent): `/System/Library/LaunchAgents/com.apple.spotlightknowledged.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [How Spotlight indexes in Golden Gate](https://eclecticlight.co/2026/10/20/how-spotlight-indexes-in-golden-gate/) (The Eclectic Light Company, 2026-10-20): Timed log entries show its importer job's place in macOS 27 indexing.
2. [spotlightknowledged high resource usages lead to fast battery drain and overheating](https://web.archive.org/web/20261119090715/https://discussions.apple.com/thread/256166110) (Apple Community, archived copy): A macOS 26.0 case with about 27 GB of memory use, which ended after a clean reinstall.
3. [High Memory Usage by spotlightknowledged on New MacBook Air M4 After macOS Tahoe Update – Normal or Fix Needed?](https://web.archive.org/web/20261116231733/https://discussions.apple.com/thread/256167358) (Apple Community, archived copy): Another report of high memory use after the macOS 26 update.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss spotlightknowledged

Seen it use too much CPU, or know what is missing here? [Open an issue about spotlightknowledged](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=spotlightknowledged%3A%20&process=spotlightknowledged) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22spotlightknowledged%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/spotlightknowledged.md)
