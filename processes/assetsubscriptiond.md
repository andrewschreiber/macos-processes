---
name: "assetsubscriptiond"
summary: "Starts downloads of files macOS needs for its current configuration. Service name and entitlements link it to Siri and generative AI model files."
summary_basis: documented
path: "/usr/libexec/assetsubscriptiond"
kind: daemon
launchd_labels: ["com.apple.assetsubscriptiond"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# assetsubscriptiond

Starts downloads of files macOS needs for its current configuration. Service name and entitlements link it to Siri and generative AI model files.

macOS 26, 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/assetsubscriptiond)

## Why it gets busy

- The current system configuration requires files that are not on the Mac yet. (documented)
- Probably during and shortly after a macOS update, when Apple says new Apple Intelligence models are downloaded and older ones removed, without naming this process. ([support.apple.com](https://support.apple.com/en-qa/121115), inferred)

## Is assetsubscriptiond a virus?

The genuine assetsubscriptiond is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.assetsubscriptiond"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/assetsubscriptiond`.

## Can I disable assetsubscriptiond?

- Probably new or updated Siri and Apple Intelligence model files would not be requested, so features that need them could stay unavailable. (inferred)

## What does assetsubscriptiond do?

It runs as root, offers one service, com.apple.siri.uaf.subscription.service, and links Apple's private UnifiedAssetFramework. A third-party developer found model catalog subscriptions in its database, such as one for English image generation, which suggests that other parts of macOS subscribe to assets and this daemon tracks the requests.

**Starts.** On demand.

**Connected with.** Apple Intelligence, Siri.

**History.** The man page says it first appeared in macOS 16.0, the number used before the release was named macOS 26. A developer reports that macOS 27.3 beta 1 began refusing service connections from apps not signed by Apple.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.47 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 19, among them protected system storage (2), credentials and keys (1), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.siri.uaf.subscription.service`.
- **Network:** It has the network client entitlement. No source found names the servers it contacts or says whether it transfers the files itself.

<details><summary>All 19 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.MobileAssetGenerativeModels`
- `com.apple.private.security.storage.os_eligibility.readonly`

**Credentials and keys**

- `com.apple.keystore.lockassertion`

**Kernel and hardware**

- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `com.apple.application-identifier`
- `com.apple.generativeexperiences.availabilityService`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.bypass-asset-types-check`
- `com.apple.private.assets.change-daemon-config`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.feedbacklogger`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.trial.client`

</details>

## Files

- `/private/var/db/assetsubscriptiond/UAFAssetSubscriptions.db`: Asset subscription database, including model catalog rows. A developer reports that any user could read it on macOS 27.0. ([source](https://github.com/jithin-sabu/purge-app/issues/387))

## launchd jobs

- `com.apple.assetsubscriptiond` (daemon): `/System/Library/LaunchDaemons/com.apple.assetsubscriptiond.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [fix: send Apple Intelligence requests through siriknowledged when macOS 27.3 refuses them (\#343)](https://github.com/jithin-sabu/purge-app/pull/418) (GitHub, 2026-11-19): Quotes log lines and describes the caller signing requirement reported in macOS 27.3 beta 1. Uses private Apple services.
2. [Keep Apple Intelligence removal working across macOS versions](https://github.com/jithin-sabu/purge-app/issues/387) (GitHub, 2026-11-16): Shows the subscription database's location and its model catalog rows on macOS 27.0.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about assetsubscriptiond](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=assetsubscriptiond%3A%20&process=assetsubscriptiond) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22assetsubscriptiond%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
