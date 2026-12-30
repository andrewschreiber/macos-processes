---
name: "intelligenceplatformd"
summary: "Analyzes content on the Mac to help build a knowledge graph about the device and its user, and answers queries."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/IntelligencePlatformCore.framework/Versions/A/intelligenceplatformd"
kind: agent
launchd_labels: ["com.apple.intelligenceplatformd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# intelligenceplatformd

Analyzes content on the Mac to help build a knowledge graph about the device and its user, and answers queries.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about intelligenceplatformd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22intelligenceplatformd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=intelligenceplatformd%3A%20&process=intelligenceplatformd) |

## What it does

It runs as an agent for the logged-in user, with Mach services including EntityResolution, EventLog and Knosis, while knowledgeconstructiond does some of the heavy processing. Its entitlements, which show what it may access, not what it reads on a given Mac, cover contacts, calendar suggestions, photo analysis, location visits, HomeKit, Wallet and usage tracking.

**History.** Eighth Rank reports that both daemons have shipped with every Mac since macOS 13. The man page is dated June 6, 2022.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.intelligenceplatformd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IntelligencePlatformCore.framework/Versions/A/intelligenceplatformd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.25 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Other parts of macOS probably cannot query the graph, so features that rely on it may give poorer results. No source lists them. (inferred)

## Why it gets busy

- Analyzing content to build the knowledge graph, together with knowledgeconstructiond. (documented)
- Answering graph queries from other parts of macOS. (inferred)

## What it can reach

- **Entitlements:** 54, among them private user data (5), protected system storage (3), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** 11, for example `com.apple.intelligenceplatform.AssetRegistry`, `com.apple.intelligenceplatform.EntityResolution`, `com.apple.intelligenceplatform.EventLog`.
- **Network:** It is entitled to make outgoing connections, but no source found says to what. Eighth Rank reports that the graph is built on the device.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.calendar.allow-suggestions`, `com.apple.private.contacts`, `com.apple.private.photos.XPCStoreOptIn`, `com.apple.private.tcc.allow.overridable`, `com.apple.private.tcc.manager.access.read`

**Protected system storage:** `com.apple.private.security.storage.IntelligencePlatform`, `com.apple.rootless.storage.coreduet_knowledge_store`, `com.apple.rootless.storage.remotemanagementd`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.CoreRoutine.Visit`, `com.apple.NPKCompanionAgent.client`, `com.apple.aned.private.ANEAccess.allow`, `com.apple.application-identifier`, `com.apple.cards.all-access`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.coreduetd.people`, `com.apple.coreservices.launchservicesd`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.homekit`, `com.apple.duet.activityscheduler.allow`, `com.apple.intelligenceplatform.Coordination`, `com.apple.intelligenceplatform.KnowledgeConstruction`, `com.apple.intelligenceplatform.View`, `com.apple.linkd.registry`, `com.apple.linkd.transcript.privileged`, `com.apple.locationd.activity`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.place_inference`, `com.apple.mediaanalysisd.client`, `com.apple.passd.library`, `com.apple.passd.payment`, `com.apple.payment.all-access`, `com.apple.pegasus.context`, `com.apple.private.accounts.allaccounts`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assetsd.xpcstore_restricted.access`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.familycircle`, `com.apple.private.homekit`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.private.managed-settings.effective-read`, `com.apple.private.mediaanalysisd.datamanagement.vuindex`, `com.apple.private.photoanalysisd.access`, `com.apple.private.suggestions.contacts`, `com.apple.private.suggestions.events`, `com.apple.private.usage-tracking`, `com.apple.proactive.eventtracker`, `com.apple.trial.client`, `platform-application`

</details>

## Files

- `~/Library/IntelligencePlatform`: Knowledge graph data in SQLite databases, which Eighth Rank reports are plaintext in a folder guarded by Full Disk Access protection. ([source](https://8rank.ai/game/apple-intelligence-personal-knowledge-graph))
- `~/Library/IntelligencePlatform/graph.db`: The graph database, according to Macwelt. It can hold personal details about the user and others. ([source](https://www.macwelt.de/article/3304708/mac-kennt-familie-siri-ai-knowledge-graph.html))

## launchd jobs

- `com.apple.intelligenceplatformd` (agent): `/System/Library/LaunchAgents/com.apple.intelligenceplatformd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Anatomy of Apple's Personal Knowledge Graph](https://8rank.ai/game/apple-intelligence-personal-knowledge-graph) (Eighth Rank): Original analysis of the databases, data sources and family scoring, using macOS 26 data.
2. [Reversing Apple Intelligence - Knosis](https://onetw0three.github.io/blog/2026-apple-knosis) (onetw0three's blog, 2026-01-07): Static analysis of Knosis, the graph's query service, on iOS 26.1, not macOS.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss intelligenceplatformd

Seen it use too much CPU, or know what is missing here? [Open an issue about intelligenceplatformd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=intelligenceplatformd%3A%20&process=intelligenceplatformd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22intelligenceplatformd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/intelligenceplatformd.md)
