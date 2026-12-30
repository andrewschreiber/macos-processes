---
name: "modelmanagerd"
summary: "Routes Apple Intelligence model requests to on-device models or to Apple's Private Cloud Compute servers."
summary_basis: documented
path: "/usr/libexec/modelmanagerd"
kind: daemon
launchd_labels: ["com.apple.modelmanagerd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# modelmanagerd

Routes Apple Intelligence model requests to on-device models or to Apple's Private Cloud Compute servers.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_modelmanagerd |
| Starts | On demand |
| Connected with | Apple Intelligence, Writing Tools, Genmoji, Apps that use the Foundation Models framework |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about modelmanagerd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22modelmanagerd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=modelmanagerd%3A%20&process=modelmanagerd) |

## What it does

Apple describes it as part of the on-device orchestration layer, deciding how to prewarm and run requests based on user activity and device context. It gives related requests a shared session ID, and Apple says the mapping to the IDs that Private Cloud Compute sees is not shared with Apple.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.modelmanagerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/modelmanagerd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.2 MB |
| CPU time, idle desktop | 0.25 s in 30 minutes, 0.76 s in the first hour after startup |
| Wakeups, idle desktop | 115 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.modelmanagerd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- On-device features such as Writing Tools, summaries, notification prioritization and Genmoji. ([reported](https://gist.github.com/vardumper/dc4aec5e90736c7bf837b9b891769bf0))
- Third-party apps that use the Foundation Models framework. They are said to get an unavailable result. ([reported](https://gist.github.com/vardumper/dc4aec5e90736c7bf837b9b891769bf0))
- Probably also Apple Intelligence requests to Private Cloud Compute, which this daemon routes. ([inferred](https://security.apple.com/documentation/private-cloud-compute/requestflow))

## Why it gets busy

- The user invokes an Apple Intelligence feature. ([documented](https://security.apple.com/documentation/private-cloud-compute/requestflow))
- It prewarms on-device models or connections to server-based models. ([documented](https://security.apple.com/documentation/private-cloud-compute/requestflow))

## What it can reach

- **Entitlements:** 31, among them protected system storage (2), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.modelmanager`, `com.apple.modelmanager.simulator`.
- **Network:** It routes server-based requests to the PrivateMLClientInferenceProviderService extension, which passes them to a separate daemon, privatecloudcomputed, for Private Cloud Compute authentication.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.MobileAssetGenerativeModels`, `com.apple.private.security.storage.os_eligibility.readonly`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `application-identifier`, `com.apple.PerfPowerServices.data-donation`, `com.apple.aned.private.allow`, `com.apple.developer.ane.increased-model-size-limit`, `com.apple.modelcatalog.full-access`, `com.apple.modelmanager.inferenceprovidermanager`, `com.apple.private.ane.allow-set-client-hints`, `com.apple.private.ane.allow-share-coalition-hints`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-write`, `com.apple.private.extensionkit.host.unsandboxed-extensions-for-extension-points`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.memorystatus`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.runningboard.assertions.modelmanager`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.ts.ane-client`, `com.apple.security.ts.asset-access`, `com.apple.trial.client`, `platform-application`, `vm-pressure-level`

</details>

## launchd jobs

- `com.apple.modelmanagerd` (daemon): `/System/Library/LaunchDaemons/com.apple.modelmanagerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Anonymous Request Routing](https://security.apple.com/documentation/private-cloud-compute/requestflow) (Apple Security Research): Apple's account of how a request reaches Private Cloud Compute.

## Not known yet

- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss modelmanagerd

Seen it use too much CPU, or know what is missing here? [Open an issue about modelmanagerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=modelmanagerd%3A%20&process=modelmanagerd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22modelmanagerd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/modelmanagerd.md)
