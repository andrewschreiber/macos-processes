---
name: "privatecloudcomputed"
summary: "Sends Apple Intelligence requests that need larger server models to Apple's Private Cloud Compute, after checking the nodes and encrypting each request."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/PrivateCloudCompute.framework/privatecloudcomputed.app/Contents/MacOS/privatecloudcomputed"
kind: agent
launchd_labels: ["com.apple.privatecloudcomputed"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# privatecloudcomputed

Sends Apple Intelligence requests that need larger server models to Apple's Private Cloud Compute, after checking the nodes and encrypting each request.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple Intelligence, Siri AI, Apple Intelligence Report in Privacy & Security settings |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about privatecloudcomputed](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22privatecloudcomputed%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=privatecloudcomputed%3A%20&process=privatecloudcomputed) |

## What it does

According to a 2026 research paper, requests reach it only when the local models cannot handle that request type. It validates each node's attestation (signed proof of the software it runs), runs as a per-user agent, and is reached through the Mach service com.apple.privatecloudcompute.

**History.** It first appeared in macOS 15, per the man page, and Apple published source code in October 2024. Apple's security guide describes a new token flow for macOS 27 and later, replacing a two-step flow with a separate identity service.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.privatecloudcomputed"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/PrivateCloudCompute.framework/privatecloudcomputed.app/Contents/MacOS/privatecloudcomputed`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.3 MB |
| CPU time, idle desktop | 0.12 s in 30 minutes, 0.36 s in the first hour after startup |
| Wakeups, idle desktop | 81 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apple Intelligence requests that need Private Cloud Compute would probably fail. ([inferred](https://arxiv.org/html/2605.24239v1))
- Features that run fully on local models should not depend on it. ([inferred](https://arxiv.org/html/2605.24239v1))

## Why it gets busy

- An Apple Intelligence feature needs a server model. ([documented](https://support.apple.com/guide/mac-help/mchlfc0d4779))
- Opening an Apple Intelligence feature may fetch node attestations before any request is sent. ([documented](https://security.apple.com/documentation/private-cloud-compute/requestflow))
- Scheduled background tasks, registered in Apple's published source code, fetch server configuration and analyze feature usage. ([documented](https://raw.githubusercontent.com/apple/security-pcc/main/Thimble/PrivateCloudComputeDaemon/TC2Daemon.swift))

**Normal or not?** Compare its activity with the Apple Intelligence Report, which lists requests sent to Private Cloud Compute. The report can be empty if there were no requests since the duration was changed. Attestation prefetching is also normal.

## What you can do

- To see what was sent, open System Settings \> Privacy & Security \> Apple Intelligence Report. Choose the last 7 days, use the features for a while, then click Export Activity. **Risk:** The exported file is readable and may hold private content. ([documented](https://support.apple.com/guide/mac-help/mchlfc0d4779))
- If cloud requests fail on a filtered network, allow TCP and UDP 443 to apple-relay.cloudflare.com, apple-relay.fastly-edge.com and cp4.cloudflare.com. Exempt Apple services from HTTPS inspection. **Risk:** The network can no longer inspect this traffic. Follow your organization's firewall policy. ([documented](https://support.apple.com/en-us/101555))
- To reduce requests on macOS 27, turn off features you do not use. For Siri AI, click Turn Off Siri in System Settings \> Siri. **Risk:** You lose Siri until you turn it on again. Apple says you can then select Siri Classic. Other Apple Intelligence features have their own switches. ([documented](https://support.apple.com/guide/mac-help/turn-restrict-access-apple-intelligence-mchlb2e44f94/mac))

## What it can reach

- **Entitlements:** 21, among them protected system storage (1), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.privatecloudcompute`.
- **Network:** Apple lists apple-relay.cloudflare.com, apple-relay.fastly-edge.com and cp4.cloudflare.com, on TCP and UDP 443. Traffic first goes to a third-party relay, which sees the IP address but cannot decrypt the content.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`

**Network and iCloud:** `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.network.socket-delegate`, `com.apple.private.network.system-token-fetch`

**Other:** `application-identifier`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.accounts.allaccounts`, `com.apple.private.biome.read-write`, `com.apple.private.cloudtelemetry`, `com.apple.private.container.access`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.osanalytics.defaults.allow`, `com.apple.private.security.daemon-container`, `com.apple.private.security.protected-system-container`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.springboard.CFUserNotification`, `com.apple.springboard.opensensitiveurl`, `com.apple.system-task-ports.name.safe`, `com.apple.transparency.privateCloudCompute`

</details>

## Management profile keys

- `AllowAppleIntelligenceReport (com.apple.configuration.intelligence.settings)`: If false, disables the Apple Intelligence Report. Declarative configuration, available from macOS 26.4. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/intelligence.settings.yaml))
- `allowAppleIntelligenceReport (com.apple.applicationaccess)`: If false, disables Apple Intelligence reports. Older restriction, deprecated in 26.4 in favor of the declarative configuration. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.privatecloudcomputed` (agent): `/System/Library/LaunchAgents/com.apple.privatecloudcomputed.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Anonymous Request Routing](https://security.apple.com/documentation/private-cloud-compute/requestflow) (security.apple.com): Apple's account of tokens, relays and rate limits, including the macOS 27 change.
2. [Unlocking Apple's Private Cloud Compute: An Analysis of Privacy-Preserving Artificial Intelligence](https://arxiv.org/html/2605.24239v1) (arxiv.org, 2026): Independent analysis on macOS 15.5 of the daemon, its tokens and the rate limits the authors met.
3. [apple/security-pcc: Thimble](https://github.com/apple/security-pcc/tree/main/Thimble) (github.com, 2024-10-24): Apple's published source code for the daemon.
4. [I verified Apple's Private Cloud Compute from my own device export](https://dev.to/nagayu/i-verified-apples-private-cloud-compute-from-my-own-device-export-2hm3) (dev.to, 2026-07-27): What an exported Apple Intelligence Report can and cannot prove about the cloud nodes.
5. [Security research on Private Cloud Compute](https://security.apple.com/blog/pcc-security-research/) (security.apple.com, 2024-10-24): Apple's announcement of the source code, with a short description of the daemon.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss privatecloudcomputed

Seen it use too much CPU, or know what is missing here? [Open an issue about privatecloudcomputed](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=privatecloudcomputed%3A%20&process=privatecloudcomputed) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22privatecloudcomputed%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/privatecloudcomputed.md)
