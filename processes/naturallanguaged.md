---
name: "naturallanguaged"
summary: "Handles post-editing requests from apps to check text that you write."
summary_basis: documented
path: "/usr/libexec/naturallanguaged"
kind: agent
launchd_labels: ["com.apple.naturallanguaged"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# naturallanguaged

Handles post-editing requests from apps to check text that you write.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/naturallanguaged)

## Why it gets busy

- An app asks it to check text. (documented)
- Probably when it runs a language model, because it holds model inference and Neural Engine entitlements. (inferred)

## Is naturallanguaged a virus?

The genuine naturallanguaged is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.naturallanguaged"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/naturallanguaged`.

## Can I disable naturallanguaged?

- Text checks that apps request would probably fail or be unavailable. (inferred)

## What does naturallanguaged do?

Apple's man page calls this launchd agent the system post editing daemon; apps reach it through the Mach service com.apple.naturallanguaged. Its entitlements (linguistic data assets, Apple's model catalog, model inference, generative text composition) suggest on-device language models and probably a relation to Writing Tools, but no Apple page found confirms that link.

**Starts.** On demand.

**History.** The man page is dated June 1, 2021. No source found says which macOS version first included the process.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 11, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.naturallanguaged`.

<details><summary>All 11 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.MobileAssetGenerativeModels`

**Other**

- `com.apple.MobileAsset.LinguisticData`
- `com.apple.aned.private.allow`
- `com.apple.application-identifier`
- `com.apple.generativeexperiences.availabilityService`
- `com.apple.generativeexperiences.textcomposition`
- `com.apple.modelcatalog.full-access`
- `com.apple.modelmanager.inference`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.biome.read-write`
- `com.apple.private.security.daemon-container`

</details>

## launchd jobs

- `com.apple.naturallanguaged` (agent): `/System/Library/LaunchAgents/com.apple.naturallanguaged.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about naturallanguaged](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=naturallanguaged%3A%20&process=naturallanguaged) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22naturallanguaged%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
