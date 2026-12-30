---
name: "PrivateMLClientInferenceProviderService"
summary: "Receives Apple Intelligence requests that need Apple's server-based models and passes them to the privatecloudcomputed daemon for Private Cloud Compute."
summary_basis: documented
path: "/System/Library/ExtensionKit/Extensions/PrivateMLClientInferenceProviderService.appex/Contents/MacOS/PrivateMLClientInferenceProviderService"
kind: app extension
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PrivateMLClientInferenceProviderService

Receives Apple Intelligence requests that need Apple's server-based models and passes them to the privatecloudcomputed daemon for Private Cloud Compute.

| | |
|---|---|
| Kind | app extension |
| Runs as | \_modelmanagerd |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Apple Intelligence, Private Cloud Compute, Apple Intelligence Report |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about PrivateMLClientInferenceProviderService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PrivateMLClientInferenceProviderService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PrivateMLClientInferenceProviderService%3A%20&process=PrivateMLClientInferenceProviderService) |

## What it does

Apple's Private Cloud Compute security guide says the modelmanagerd daemon routes requests to this extension, and privatecloudcomputed then handles authentication and fetches attestations. It is an ExtensionKit extension with no launchd job of its own.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.cloudml.inference.PrivateMLClientInferenceProviderService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/PrivateMLClientInferenceProviderService.appex/Contents/MacOS/PrivateMLClientInferenceProviderService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.3 MB |
| CPU time, idle desktop | 0.24 s in 30 minutes, 0.54 s in the first hour after startup |
| Wakeups, idle desktop | 82 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apple Intelligence requests that need server-based models would probably fail. ([inferred](https://security.apple.com/documentation/private-cloud-compute/requestflow))

## Why it gets busy

- An Apple Intelligence request goes to a server-based model. ([documented](https://security.apple.com/documentation/private-cloud-compute/requestflow))

**Normal or not?** To see whether the Mac really sent requests, open the Apple Intelligence Report in System Settings \> Privacy & Security. It covers the last 15 minutes by default, or the last 7 days, and can be empty if nothing was sent since you changed the duration.

## What you can do

- If cloud requests fail on a managed network, allow apple-relay.cloudflare.com, apple-relay.fastly-edge.com and cp4.cloudflare.com on port 443, TCP and UDP. **Risk:** Opens outbound traffic to these hosts; check your network policy first. ([documented](https://support.apple.com/en-us/101555))
- To see what was sent, open System Settings \> Privacy & Security \> Apple Intelligence Report, choose a duration, then click Export Activity. **Risk:** The file records your requests and may hold private content; store it with care. ([documented](https://support.apple.com/guide/mac-help/mchlfc0d4779))

## What it can reach

- **Entitlements:** 26. They show what it may do, not what it does.
- **Network:** Whether the extension opens connections itself is not known. For Private Cloud Compute, Apple lists apple-relay.cloudflare.com, apple-relay.fastly-edge.com and cp4.cloudflare.com on port 443, TCP and UDP.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.PerfPowerServices.data-donation`, `com.apple.cloudtelemetryd`, `com.apple.modelcatalog.full-access`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-write`, `com.apple.private.cloudtelemetry`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.privatecloudcompute.bundleIdentifierOverride`, `com.apple.privatecloudcompute.knownRateLimits`, `com.apple.privatecloudcompute.prefetchRequest`, `com.apple.privatecloudcompute.requests`, `com.apple.privatecloudcompute.usage`, `com.apple.security.attestation.access`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.springboard.opensensitiveurl`

</details>

## Management profile keys

- `AllowWritingTools (Intelligence Settings declaration)`: If false, disables Writing Tools; not documented to stop this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/intelligence.settings.yaml))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Anonymous Request Routing](https://security.apple.com/documentation/private-cloud-compute/requestflow) (Apple Security Research): Apple's description of the full request path, including authentication, one-time tokens and rate limits.
2. [Unlocking Apple's Private Cloud Compute: An Analysis of Privacy-Preserving Artificial Intelligence](https://arxiv.org/html/2605.24239v1) (arXiv, 2026): Independent study of the Private Cloud Compute client on macOS 15.5, covering related daemons.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss PrivateMLClientInferenceProviderService

Seen it use too much CPU, or know what is missing here? [Open an issue about PrivateMLClientInferenceProviderService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PrivateMLClientInferenceProviderService%3A%20&process=PrivateMLClientInferenceProviderService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PrivateMLClientInferenceProviderService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/privatemlclientinferenceproviderservice.md)
