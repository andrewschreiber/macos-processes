---
name: "ModelCatalogAgent"
summary: "Catalogs machine learning models, adapters and tokenizers for the system; its man page calls it a daemon storing base models and adapters."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/ModelCatalogRuntime.framework/Versions/A/ModelCatalogAgent"
kind: agent
launchd_labels: ["com.apple.ModelCatalogAgent"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ModelCatalogAgent

Catalogs machine learning models, adapters and tokenizers for the system; its man page calls it a daemon storing base models and adapters.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple Intelligence |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about ModelCatalogAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ModelCatalogAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ModelCatalogAgent%3A%20&process=ModelCatalogAgent) |

## What it does

This per-user launchd agent offers two Mach services, for the catalog and for subscriptions, and its entitlements cover Apple Intelligence and generative model asset storage, so it probably serves Apple Intelligence features. A separate daemon, modelcatalogd, has the same one-line man page description.

**History.** Its man page is dated November 4, 2024.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ModelCatalogAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ModelCatalogRuntime.framework/Versions/A/ModelCatalogAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.45 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- System features that request a model, adapter or tokenizer would probably fail to find it; Apple does not list which ones depend on this agent. (inferred)

## What it can reach

- **Entitlements:** 17, among them protected system storage (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.modelcatalog.catalog`, `com.apple.modelcatalog.subscriptions`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.AppleIntelligencePlatform`, `com.apple.private.security.storage.MobileAssetGenerativeModels`, `com.apple.private.security.storage.os_eligibility.readonly`

**Other:** `com.apple.SystemConfiguration.SCDynamicStore-read-no-fault`, `com.apple.application-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.biome.read-only`, `com.apple.private.biome.writer`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.trial.client`

</details>

## Files

- `Logs/ModelCatalog/model_catalog_dump.txt (inside a sysdiagnose archive)`: A diagnostic text dump of the catalog, not the agent's live data; a Jamf Community author says /usr/bin/modelcatalogdump creates it. ([source](https://community.jamf.com/tech-thoughts-180/iq-check-on-device-vs-pcc-reading-the-signals-hidden-on-your-mac-57167))

## launchd jobs

- `com.apple.ModelCatalogAgent` (agent): `/System/Library/LaunchAgents/com.apple.ModelCatalogAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [IQ Check: On-Device vs PCC — Reading the Signals Hidden on Your Mac](https://community.jamf.com/tech-thoughts-180/iq-check-on-device-vs-pcc-reading-the-signals-hidden-on-your-mac-57167) (Jamf Community, 2025-12-11): Shows admins how to find and read the catalog dump in a sysdiagnose.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss ModelCatalogAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about ModelCatalogAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ModelCatalogAgent%3A%20&process=ModelCatalogAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ModelCatalogAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/modelcatalogagent.md)
