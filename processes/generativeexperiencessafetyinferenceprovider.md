---
name: "GenerativeExperiencesSafetyInferenceProvider"
summary: "Probably runs the safety models that check Apple Intelligence requests, and perhaps results, for harmful or sensitive content."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/GenerativeExperiencesSafetyInferenceProvider.appex/Contents/MacOS/GenerativeExperiencesSafetyInferenceProvider"
kind: app extension
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# GenerativeExperiencesSafetyInferenceProvider

Probably runs the safety models that check Apple Intelligence requests, and perhaps results, for harmful or sensitive content.

| | |
|---|---|
| Kind | app extension |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Apple Intelligence, Apps that use the Foundation Models framework |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about GenerativeExperiencesSafetyInferenceProvider](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22GenerativeExperiencesSafetyInferenceProvider%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=GenerativeExperiencesSafetyInferenceProvider%3A%20&process=GenerativeExperiencesSafetyInferenceProvider) |

## What it does

It is an ExtensionFoundation system extension, not a launchd job, that links Apple's private ModelManagerServices and GenerativeExperiencesRuntime frameworks and has entitlements for the model catalog and generative model assets. An independent analysis of macOS 27.0.1 describes a separate safety process with a text safety classifier and an image guard, without giving this process name.

**History.** It predates macOS 27: a third-party code repository with data current to June 28, 2025 names it at the same path.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.GenerativeFunctions.GenerativeExperiencesSafetyInferenceProvider"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/GenerativeExperiencesSafetyInferenceProvider.appex/Contents/MacOS/GenerativeExperiencesSafetyInferenceProvider`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably on-device Apple Intelligence requests that need a guardrail check; how they behave without it is not known. (inferred)

## Why it gets busy

- Probably when an app or system feature sends a request to an on-device Apple model. ([inferred](https://developer.apple.com/tutorials/data/documentation/foundationmodels/improving-the-safety-of-generative-model-output.md))

**Normal or not?** One author measured about 675 MiB for the on-device safety process shortly after a long request, on an M3 Max with macOS 27.0.1. The article does not name the process, so the match is likely but not confirmed.

## What it can reach

- **Entitlements:** 9, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.MobileAssetGenerativeModels`

**Other:** `com.apple.application-identifier`, `com.apple.modelcatalog.full-access`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.biome.read-write`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Exploring Apple's On-Device Model: Twenty Billion Parameters in Flash](https://www.airealist.ai/p/exploring-apple-on-device-model) (The AI Realist, 2026-10-25): Measures the safety process's memory and describes its two models, using system logs and Apple's own tools.
2. [Improving the safety of generative model output](https://developer.apple.com/tutorials/data/documentation/foundationmodels/improving-the-safety-of-generative-model-output.md) (Apple Developer Documentation, 2026): Apple explains guardrail checks, the errors apps receive, and how developers should handle them. It does not name this process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss GenerativeExperiencesSafetyInferenceProvider

Seen it use too much CPU, or know what is missing here? [Open an issue about GenerativeExperiencesSafetyInferenceProvider](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=GenerativeExperiencesSafetyInferenceProvider%3A%20&process=GenerativeExperiencesSafetyInferenceProvider) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22GenerativeExperiencesSafetyInferenceProvider%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/generativeexperiencessafetyinferenceprovider.md)
