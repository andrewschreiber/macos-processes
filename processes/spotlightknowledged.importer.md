---
name: "spotlightknowledged.importer"
summary: "Probably brings content into the knowledge index that Spotlight uses for search. Apple does not describe it publicly."
summary_basis: inferred
path: "/usr/libexec/spotlightknowledged.importer"
kind: agent
launchd_labels: ["com.apple.spotlightknowledged.importer"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# spotlightknowledged.importer

Probably brings content into the knowledge index that Spotlight uses for search. Apple does not describe it publicly.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Spotlight search |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about spotlightknowledged.importer](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22spotlightknowledged.importer%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=spotlightknowledged.importer%3A%20&process=spotlightknowledged.importer) |

## What it does

It runs as a launchd agent for the logged-in user and offers a Mach service under its own name. It links Apple's private SpotlightKnowledgeDaemon framework. Its entitlements cover internal Core Spotlight access, the Spotlight storage area, generative search indexes and document understanding. They show what it may use, not what it does at a given moment.

**History.** A third-party reference lists its launchd job file, com.apple.spotlightknowledged.importer.plist, on macOS 26.2. No source found says when it first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.spotlightknowledged.importer"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/spotlightknowledged.importer`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 38, among them protected system storage (1), credentials and keys (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.spotlightknowledged.importer`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.spotlight`

**Credentials and keys:** `com.apple.keystore.allow.background-processing-assertions`

**Kernel and hardware:** `com.apple.private.iokit.powersource-control`

**Other:** `com.apple.TextUnderstanding.DocumentUnderstandingHarvesting`, `com.apple.apfs.unlock`, `com.apple.application-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.filederivatives.derive`, `com.apple.intelligenceplatform.View`, `com.apple.mobileassetd.v2`, `com.apple.private.CacheDelete`, `com.apple.private.agentmanager.client.itemStatus`, `com.apple.private.cascade.donation-requester`, `com.apple.private.ciphermld.allow`, `com.apple.private.corepersonalization.client.graphEmbedding`, `com.apple.private.corespotlight.allowcarplayapps`, `com.apple.private.corespotlight.allownotifications`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.corespotlight.sender`, `com.apple.private.generativesearch.client.index`, `com.apple.private.generativesearch.client.salientpostings`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.private.spotlight.openjournal`, `com.apple.private.spotlight.search.internal`, `com.apple.private.suggestions.spotlightknowledged`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.mach-register.global-name`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.spotlight.entitledattributes`, `com.apple.spotlight.search`, `com.apple.tailspin.dump-output`, `com.apple.trial.client`

</details>

## launchd jobs

- `com.apple.spotlightknowledged.importer` (agent): `/System/Library/LaunchAgents/com.apple.spotlightknowledged.importer.plist`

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
- What it connects to
- Its files on disk

## Discuss spotlightknowledged.importer

Seen it use too much CPU, or know what is missing here? [Open an issue about spotlightknowledged.importer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=spotlightknowledged.importer%3A%20&process=spotlightknowledged.importer) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22spotlightknowledged.importer%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/spotlightknowledged.importer.md)
