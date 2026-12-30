---
name: "ProtectedCloudKeySyncing"
summary: "Backs up encrypted Protected Cloud Storage (PCS) keys to iCloud and syncs them through CloudKit."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/ProtectedCloudStorage.framework/Helpers/ProtectedCloudKeySyncing"
kind: agent
launchd_labels: ["com.apple.protectedcloudstorage.protectedcloudkeysyncing"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ProtectedCloudKeySyncing

Backs up encrypted Protected Cloud Storage (PCS) keys to iCloud and syncs them through CloudKit.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | iCloud, iCloud Keychain |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about ProtectedCloudKeySyncing](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ProtectedCloudKeySyncing%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ProtectedCloudKeySyncing%3A%20&process=ProtectedCloudKeySyncing) |

## What it does

A launchd agent in Apple's private ProtectedCloudStorage framework, it runs as the logged-in user, with entitlements that also cover the keychain and iCloud Keychain sync (CKKS). The keys are probably the CloudKit service keys in Apple's security guide, which protect private iCloud data, though the guide mentions neither PCS nor this process.

**History.** The man page is dated November 2, 2016. A user reported its keychain prompts on macOS Sierra 10.12.5 in June 2017, and others on the High Sierra GM in September 2017.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.protectedcloudstorage.protectedcloudkeysyncing"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ProtectedCloudStorage.framework/Helpers/ProtectedCloudKeySyncing`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- New or changed PCS keys would probably not be backed up or reach other devices. (inferred)
- Apps on this Mac could probably fail to read encrypted iCloud data if a needed key has not arrived. (inferred)

## Why it gets busy

- Probably wakes when a push notification or a message from another of the user's devices signals a key change, as its launchd services and entitlements include both. (inferred)

## What you can do

- For repeated Local Items password prompts on High Sierra, one user turned iCloud Keychain off, deleted that Mac's copy, then turned it on again to reload it. **Risk:** Passwords only on that Mac can be lost; first confirm another device has them. One user's 2017 report, not Apple advice. ([reported](https://developer.apple.com/forums/thread/87057))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 30, among them private user data (1), credentials and keys (4), Network and iCloud (13). They show what it may do, not what it does.
- **Mach services:** `com.apple.private.alloy.pcskey.sync-idswake`, `com.apple.protectedcloudstorage.protectedcloudkeysyncing`, `com.apple.protectedcloudstorage.protectedcloudkeysyncing.pairedsync`.
- **Network:** Connects to iCloud through CloudKit, according to its man page. Its entitlements also point to Apple's push service and device-to-device messaging (IDS).

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `com.apple.keystore.access-keychain-keys`, `com.apple.keystore.lockassertion`, `keychain-access-groups`, `keychain-cloud-circle`

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.buddyAccess`, `com.apple.private.cloudkit.packages`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.supportservice`, `com.apple.private.cloudkit.systemService`, `com.apple.private.ids.messaging`

**Other:** `application-identifier`, `backupd-connection-initiate`, `com.apple.application-identifier`, `com.apple.nano.nanoregistry`, `com.apple.private.accounts.allaccounts`, `com.apple.private.ckks`, `com.apple.private.ckks.currentitempointers_read`, `com.apple.private.ckks.currentitempointers_write`, `com.apple.private.ckks.plaintextfields`, `com.apple.private.octagon`, `com.apple.private.octagon.walrus`, `com.apple.securebackupd.access`

</details>

## launchd jobs

- `com.apple.protectedcloudstorage.protectedcloudkeysyncing` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.protectedcloudstorage.protectedcloudkeysyncing.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Huge Issues With Keychain After GM…](https://developer.apple.com/forums/thread/87057) (Apple Developer Forums, 2017-09): Several High Sierra users compare Local Items prompts from this and other iCloud processes, and workarounds they tried.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss ProtectedCloudKeySyncing

Seen it use too much CPU, or know what is missing here? [Open an issue about ProtectedCloudKeySyncing](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ProtectedCloudKeySyncing%3A%20&process=ProtectedCloudKeySyncing) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ProtectedCloudKeySyncing%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/protectedcloudkeysyncing.md)
