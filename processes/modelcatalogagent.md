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

macOS 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/modelcatalogagent)

## Is ModelCatalogAgent a virus?

The genuine ModelCatalogAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ModelCatalogAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ModelCatalogRuntime.framework/Versions/A/ModelCatalogAgent`.

## Can I disable ModelCatalogAgent?

- System features that request a model, adapter or tokenizer would probably fail to find it; Apple does not list which ones depend on this agent. (inferred)

## What does ModelCatalogAgent do?

This per-user launchd agent offers two Mach services, for the catalog and for subscriptions, and its entitlements cover Apple Intelligence and generative model asset storage, so it probably serves Apple Intelligence features. A separate daemon, modelcatalogd, has the same one-line man page description.

**Starts.** On demand.

**Connected with.** Apple Intelligence.

**History.** Its man page is dated November 4, 2024.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.45 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 17, among them protected system storage (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.modelcatalog.catalog`, `com.apple.modelcatalog.subscriptions`.

<details><summary>All 17 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.AppleIntelligencePlatform`
- `com.apple.private.security.storage.MobileAssetGenerativeModels`
- `com.apple.private.security.storage.os_eligibility.readonly`

**Other**

- `com.apple.SystemConfiguration.SCDynamicStore-read-no-fault`
- `com.apple.application-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.bypass-asset-types-check`
- `com.apple.private.biome.read-only`
- `com.apple.private.biome.writer`
- `com.apple.private.intelligenceplatform.client-identifier`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.xpc.launchd.per-user-lookup`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.trial.client`

</details>

## Files

- `Logs/ModelCatalog/model_catalog_dump.txt (inside a sysdiagnose archive)`: A diagnostic text dump of the catalog, not the agent's live data; a Jamf Community author says /usr/bin/modelcatalogdump creates it. ([source](https://community.jamf.com/tech-thoughts-180/iq-check-on-device-vs-pcc-reading-the-signals-hidden-on-your-mac-57167))

## launchd jobs

- `com.apple.ModelCatalogAgent` (agent): `/System/Library/LaunchAgents/com.apple.ModelCatalogAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [IQ Check: On-Device vs PCC — Reading the Signals Hidden on Your Mac](https://community.jamf.com/tech-thoughts-180/iq-check-on-device-vs-pcc-reading-the-signals-hidden-on-your-mac-57167) (Jamf Community, 2025-12-11): Shows admins how to find and read the catalog dump in a sysdiagnose.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about ModelCatalogAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ModelCatalogAgent%3A%20&process=ModelCatalogAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ModelCatalogAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
