---
name: "icloudwebd"
summary: "Backs iCloud Web features and probably helps your Mac answer iCloud.com searches of iCloud Drive and Photos."
summary_basis: inferred
path: "/usr/libexec/icloudwebd"
kind: agent
launchd_labels: ["com.apple.icloudwebd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# icloudwebd

Backs iCloud Web features and probably helps your Mac answer iCloud.com searches of iCloud Drive and Photos.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | iCloud.com, Search on iCloud.com, iCloud Drive, iCloud Photos |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about icloudwebd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22icloudwebd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=icloudwebd%3A%20&process=icloudwebd) |

## What it does

Apple's man page lists no configuration options for this per-user launchd agent. Its entitlements for Spotlight, Photos and file providers fit Search on iCloud.com, where a trusted device answers from its local index, but Apple's pages do not name this process.

**History.** The man page is dated August 1, 2025; no source found gives the first macOS version with this process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.icloudwebd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/icloudwebd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably this Mac could no longer supply iCloud Drive and Photos search results on iCloud.com. ([inferred](https://support.apple.com/102630))

**Supported way to turn it off.** System Settings \> your name \> iCloud \> Data Access on iCloud.com: Allow Search and Allow Data Access (macOS 26.4 or later). Apple does not say whether turning these off stops it.

## Why it gets busy

- Probably when someone signed in to your account searches iCloud Drive or Photos on iCloud.com and this Mac supplies the results. ([inferred](https://support.apple.com/guide/security/sec0057159bf/web))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceFileProviderDomain`, photos, iCloud files.
- **Entitlements:** 33, among them private user data (2), Network and iCloud (8). They show what it may do, not what it does.
- **Mach services:** `com.apple.icloudwebd`, `com.apple.private.alloy.icloudweb-idswake`, `com.apple.usernotifications.delegate.com.apple.icloudwebd`.
- **Network:** Its entitlements allow outgoing connections, Apple push and IDS, Apple's device messaging. Apple says Search on iCloud.com uses IDS with end-to-end encryption; that this process carries those messages is an inference.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.photos.managedspotlightindex.read-write`, `com.apple.private.tcc.allow`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.private.aps-connection-initiate`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.private.ids.registration`, `com.apple.private.ids.remoteurlconnection`, `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `com.apple.assistant.cdm.client`, `com.apple.authkit.client.private`, `com.apple.cdp.walrus`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.hardened-process`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.fileprovider.enumerate`, `com.apple.intelligenceplatform.EntityResolution`, `com.apple.intelligenceplatform.View`, `com.apple.private.accounts.allaccounts`, `com.apple.private.clouddocs.can-get-ckrecordid`, `com.apple.private.clouddocs.sharing.private-interface`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.application-groups`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.spotlight.photos.entitledattributes`, `com.apple.springboard.CFUserNotification`

</details>

## launchd jobs

- `com.apple.icloudwebd` (agent): `/System/Library/LaunchAgents/com.apple.icloudwebd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss icloudwebd

Seen it use too much CPU, or know what is missing here? [Open an issue about icloudwebd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=icloudwebd%3A%20&process=icloudwebd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22icloudwebd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/icloudwebd.md)
