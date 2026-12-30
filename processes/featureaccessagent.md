---
name: "FeatureAccessAgent"
summary: "Manages iCloud subscription status in the background, according to its Apple man page."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CloudSubscriptionFeatures.framework/FeatureAccessAgent"
kind: agent
launchd_labels: ["com.apple.FeatureAccessAgent"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# FeatureAccessAgent

Manages iCloud subscription status in the background, according to its Apple man page.

| | |
|---|---|
| Kind | agent |
| Runs as | mobile |
| Starts | On demand |
| Connected with | iCloud subscription |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about FeatureAccessAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FeatureAccessAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FeatureAccessAgent%3A%20&process=FeatureAccessAgent) |

## What it does

This per-user launchd agent, which its man page says users should not launch by hand, sits in Apple's private CloudSubscriptionFeatures framework and offers the service com.apple.ind.cloudfeatures. Its entitlements cover Apple Account access, CloudKit, push connections and writing cloud subscription availability for Apple's generative features, which suggests it also helps decide which features an account can use, but Apple does not describe this.

**History.** First appeared in macOS 15.0, per its man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.FeatureAccessAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CloudSubscriptionFeatures.framework/FeatureAccessAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7 MB |
| CPU time, idle desktop | 0.02 s in 30 minutes, 0.13 s in the first hour after startup |
| Wakeups, idle desktop | 80 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps and system features could probably get missing or outdated iCloud subscription information. (inferred)

## What it can reach

- **Entitlements:** 25, among them credentials and keys (1), Network and iCloud (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.ind.cloudfeatures`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.private.system-keychain`

**Network and iCloud:** `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.spi`

**Other:** `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.TapToRadarKit.service-access`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.authkit.client.private`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.generativeexperiences.availabilityService`, `com.apple.generativeexperiences.availabilityService.secureWriteCloudSubscriptionFeaturesAvailability`, `com.apple.mobileactivationd.bridge`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.modelcatalog.full-access`, `com.apple.private.followup`, `com.apple.private.ind.client`, `com.apple.security.attestation.access`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.timed`

</details>

## launchd jobs

- `com.apple.FeatureAccessAgent` (agent): `/System/Library/LaunchAgents/com.apple.FeatureAccessAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [FEATUREACCESSAGENT(8)](https://keith.github.io/xcode-man-pages/FeatureAccessAgent.8.html) (keith.github.io, 2024-01-10): Online copy of Apple's short man page.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss FeatureAccessAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about FeatureAccessAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FeatureAccessAgent%3A%20&process=FeatureAccessAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FeatureAccessAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/featureaccessagent.md)
