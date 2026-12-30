---
name: "cloudphotod"
summary: "Handles all iCloud Photos activity on the Mac, including keeping the photo library in sync with iCloud."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CloudPhotoLibrary.framework/Versions/A/Support//cloudphotod"
kind: agent
launchd_labels: ["com.apple.cloudphotod"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# cloudphotod

Handles all iCloud Photos activity on the Mac, including keeping the photo library in sync with iCloud.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Photos app, iCloud Photos, System Settings \> Apple Account \> iCloud \> Photos |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about cloudphotod](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cloudphotod%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cloudphotod%3A%20&process=cloudphotod) |

## What it does

launchd runs this agent as the logged-in user, not as root, and its entitlements cover CloudKit and Apple push. The man page points to photolibraryd and mstreamd as related processes.

**History.** The man page in macOS 27.3 is dated December 18, 2018.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.cloudphotod"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CloudPhotoLibrary.framework/Versions/A/Support//cloudphotod`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- New photos, edits and deletions on this Mac would not sync with iCloud or other devices. (inferred)
- Stopping it during a sync can leave photo libraries mismatched between devices. ([reported](https://osxdaily.com/2025/06/02/explaining-cloudd-photolibraryd-cloudphotod-processes-in-macos/))

**Supported way to turn it off.** System Settings \> \[your name\] \> iCloud \> Photos \> Sync this Mac

## Why it gets busy

- iCloud Photos was just turned on. Apple says the first upload can take a while, depending on collection size and internet speed. ([documented](https://support.apple.com/en-il/108782))
- Many photos were edited or deleted at once. ([reported](https://osxdaily.com/2025/06/02/explaining-cloudd-photolibraryd-cloudphotod-processes-in-macos/))
- The Mac or another device was offline and is catching up. ([reported](https://osxdaily.com/2025/06/02/explaining-cloudd-photolibraryd-cloudphotod-processes-in-macos/))
- macOS was just updated. ([reported](https://osxdaily.com/2025/06/02/explaining-cloudd-photolibraryd-cloudphotod-processes-in-macos/))
- An orphaned iCloud Shared Library zone made sync fail and retry in a loop, as one user showed with logs on macOS 26.4.1. ([reported](https://gist.github.com/rmarinpa/c52c6582b4e781d238ffdc2649c008e0))

**Normal or not?** Compare its activity with the sync status in Photos: select Library, click All Photos, and scroll to the bottom. Apple says Low Power Mode, Low Data Mode or full iCloud storage, among other reasons, can pause syncing.

## What you can do

- Pause syncing for one day. In Photos, select Library, click All Photos, scroll down and click Pause. **Risk:** New photos and edits do not sync meanwhile. Pause may not be offered, depending on library status. ([documented](https://support.apple.com/en-il/108782))
- If syncing is stalled, act on the status message at the bottom of All Photos in Photos, for example when iCloud storage is full. Leave iCloud Photos on. **Risk:** Apple warns that turning iCloud Photos off restarts syncing. ([documented](https://support.apple.com/en-gb/101559))
- To stop syncing on this Mac, turn off Sync this Mac in System Settings \> \[your name\] \> iCloud \> Photos. **Risk:** Edits, uploads and deletions stop syncing with this Mac. Remove from Mac removes the photos without saving a copy on it. ([documented](https://support.apple.com/en-ae/102179))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`, photos, all files (Full Disk Access), `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 29, among them private user data (1), credentials and keys (1), Network and iCloud (16). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.photos.cloud.datarepair`, `com.apple.cloudphotod`, `com.apple.cloudphotod.daemon`, `com.apple.photos.cloud.pushnotification`, `com.apple.photos.cloud.pushnotification.dev`.
- **Network:** It connects to iCloud and uses Apple push notifications. Apple publishes no host list for this process, but its general iCloud list includes \*.icloud.com, \*.icloud-content.com and \*.apple-cloudkit.com on port 443.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-extended-share-access`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.assetBoundaryKey`, `com.apple.private.cloudkit.displaysSystemAcceptPrompt`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.onDeviceStreaming`, `com.apple.private.cloudkit.rereferencing`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.dark-wake-network-reachability`

**Other:** `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.authkit.client.private`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.duet.activityscheduler.allow`, `com.apple.mobile.keybagd.UserManager.sync`, `com.apple.private.accounts.allaccounts`, `com.apple.private.dark-wake-push`, `com.apple.private.push-to-wake`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Management profile keys

- `allowCloudPhotoLibrary (com.apple.applicationaccess)`: When false, disables iCloud Photo Library and removes photos not fully downloaded from local storage. macOS 10.12 and later. Support on unsupervised devices and with Managed Apple Accounts is deprecated. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.cloudphotod` (agent): `/System/Library/LaunchAgents/com.apple.cloudphotod.plist`

## Security history

- [CVE-2023-40434](https://support.apple.com/en-gu/120950), fixed in macOS Sonoma 14: An app may be able to access a user's Photos Library. Apple names the component iCloud Photo Library, not this process.
- [CVE-2022-46710](https://support.apple.com/102808), fixed in macOS Ventura 13.1: Location data may be shared via iCloud links even if Location metadata is disabled via the Share Sheet. Apple names the component iCloud Photo Library, not this process.
- [CVE-2022-32849](https://support.apple.com/102891), fixed in macOS Monterey 12.5: An app may be able to access sensitive user information. Apple names the component iCloud Photo Library, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Fix iCloud Photos stuck on "Syncing X items" caused by orphan Shared Library zone](https://gist.github.com/rmarinpa/c52c6582b4e781d238ffdc2649c008e0) (GitHub Gist, 2026-05-03): Logs and cause of one sync loop. Its fix is unsupported, irreversible, and can lose photos if misused.

## Not known yet

- Result of removing it
- Its files on disk

## Discuss cloudphotod

Seen it use too much CPU, or know what is missing here? [Open an issue about cloudphotod](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cloudphotod%3A%20&process=cloudphotod) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cloudphotod%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/cloudphotod.md)
