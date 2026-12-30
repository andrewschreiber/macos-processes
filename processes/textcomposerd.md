---
name: "textcomposerd"
summary: "Apple background service that, per its man page, powers generative experiences such as text composition on the Mac."
summary_basis: documented
path: "/usr/libexec/textcomposerd"
kind: agent
launchd_labels: ["com.apple.textcomposerd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# textcomposerd

Apple background service that, per its man page, powers generative experiences such as text composition on the Mac.

macOS 26, 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/textcomposerd)

## Why it gets busy

- Probably when an app asks for generated or rewritten text, given its model inference entitlement. (inferred)

## Is textcomposerd a virus?

The genuine textcomposerd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.textcomposerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/textcomposerd`.

## Can I disable textcomposerd?

- Probably generative text composition in apps that depend on its Mach services; Apple does not list which features or apps. (inferred)

## What does textcomposerd do?

It runs as a launchd agent for the logged-in user and offers two Mach services, for text composition and external text composition. Its entitlements let it request model inference, use the model catalog and access generative model assets.

**Starts.** On demand.

**Connected with.** Apple Intelligence text composition, Writing Tools (probable link, not confirmed by Apple).

**History.** The man page is dated March 20, 2025. No source found says which macOS version first included the process.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 26, among them protected system storage (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.generativeexperiences.externaltextcomposition`, `com.apple.generativeexperiences.textcomposition`.
- **Network:** Its entitlements allow outgoing and incoming connections, but no source found says which servers it contacts or why.

<details><summary>All 26 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.MobileAssetGenerativeModels`

**Network and iCloud**

- `com.apple.security.network.client`
- `com.apple.security.network.server`

**Other**

- `com.apple.Archetype.personalContext`
- `com.apple.PerfPowerServices.data-donation`
- `com.apple.application-identifier`
- `com.apple.intelligenceflow.context`
- `com.apple.intelligenceflow.contextIntelligence`
- `com.apple.intelligenceflow.orchestrator`
- `com.apple.intelligenceflow.orchestrator.features`
- `com.apple.intelligenceflow.querydecoration`
- `com.apple.intelligenceflow.toolbox`
- `com.apple.intelligenceflow.transcript-entity-querying`
- `com.apple.intelligenceflow.transcript-entity-querying.query-all-groups`
- `com.apple.intelligenceflow.uiContext`
- `com.apple.modelcatalog.full-access`
- `com.apple.modelmanager.inference`
- `com.apple.private.archetype.personalization`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.biome.read-write`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.proactive.input.suggester`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.mach-lookup.global-name`
- `platform-application`

</details>

## launchd jobs

- `com.apple.textcomposerd` (agent): `/System/Library/LaunchAgents/com.apple.textcomposerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about textcomposerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=textcomposerd%3A%20&process=textcomposerd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22textcomposerd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
