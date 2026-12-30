---
name: "itunescloudd"
summary: "Probably handles the Music app's cloud side: synced library, subscription status and play reports."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/iTunesCloud.framework/Support/itunescloudd"
kind: agent
launchd_labels: ["com.apple.itunescloudd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# itunescloudd

Probably handles the Music app's cloud side: synced library, subscription status and play reports.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Music app, Apple Music subscription, Sync Library, iTunes Match |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about itunescloudd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22itunescloudd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=itunescloudd%3A%20&process=itunescloudd) |

## What it does

A launch agent in Apple's private iTunesCloud framework, it runs as the logged-in user and registers launchd services named for subscription status, library authorization tokens, play activity and in-app messages. Apple has no man page for it, and no Apple description was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.itunescloudd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/iTunesCloud.framework/Support/itunescloudd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.17 s in the first hour after startup |
| Wakeups, idle desktop | 53 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably Sync Library: cloud library changes would not reach or leave this Mac. (inferred)
- Probably Apple Music subscription checks and play activity reports, judging by its launchd service names. (inferred)

**Supported way to turn it off.** Music \> Settings \> General \> Sync Library. This turns off only library syncing, not the process.

## Why it gets busy

- Probably a music library sync, for example after Sync Library is turned on or a large library changes. (inferred)
- Probably an Apple push notification or a message from another of the user's devices. Its launchd job has services for both. (inferred)

## What you can do

- Look for Updating Cloud Library at the bottom of the Music sidebar. If it is there, a library sync is still running, which may explain the activity. **Risk:** None, only a check. ([inferred](https://support.apple.com/en-us/HT204925))
- If you do not need your library on other devices, clear Sync Library in Music \> Settings \> General. This may reduce its work but is not known to stop the process. **Risk:** Library will probably stop syncing with your other devices. Apple says to back it up before any changes. ([inferred](https://support.apple.com/en-us/HT204925))

## What it can reach

- **Privacy:** Apple lets it use without asking you: media library, `kTCCServiceWillow`.
- **Entitlements:** 79, among them private user data (7), protected system storage (1), credentials and keys (1), kernel and hardware (1), Network and iCloud (14). They show what it may do, not what it does.
- **Mach services:** 9, for example `com.apple.aps.itunescloudd`, `com.apple.itunescloud.in-app-message-service`, `com.apple.itunescloud.library-auth-token-provider`.
- **Network:** Probably connects to Apple's media services and uses Apple push notifications. No host list from Apple was found.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.modify`, `com.apple.private.tcc.manager.access.read`, `com.apple.private.tcc.manager.check-by-audit-token`, `com.apple.private.tcc.manager.expiration.delete`, `com.apple.private.tcc.manager.expiration.read`, `com.apple.private.tcc.manager.get-identity-for-credential`

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.FairPlayIOKitUserClient.access`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.icloud-services`, `com.apple.developer.networking.multipath`, `com.apple.networkd.set_source_application`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cfnetwork.har-capture-amp`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.high-priority`, `com.apple.private.ids.prefer-infrawifi`, `com.apple.private.ids.self-session`, `com.apple.private.network.socket-delegate`, `com.apple.private.network.system-token-fetch`, `com.apple.security.network.client`, `com.apple.symptoms.NetworkOfInterest`

**Other:** `FairPlay-Classic-Client`, `adi-client`, `application-identifier`, `backupd-connection-initiate`, `com.apple.CommCenter.fine-grained`, `com.apple.PairingManager.Read`, `com.apple.PairingManager.Write`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.accounts.inactive.fullaccess`, `com.apple.application-identifier`, `com.apple.appprotectiond.guard.access`, `com.apple.appprotectiond.read.access`, `com.apple.atc.private`, `com.apple.authkit.client.internal`, `com.apple.coremedia.allow-protected-content-playback`, `com.apple.developer.homekit`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.frontboard.launchapplications`, `com.apple.homekit.private-spi-access`, `com.apple.itunesstored.private`, `com.apple.linkd.registry`, `com.apple.linkd.transcript.privileged`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.usage_oracle`, `com.apple.mediaremote.output-device-passwords.read`, `com.apple.nano.nanoregistry`, `com.apple.private.CacheDelete`, `com.apple.private.MobileContainerManager.otherIdLookup`, `com.apple.private.accounts.allaccounts`, `com.apple.private.appintents.connection`, `com.apple.private.appintents.extension-host`, `com.apple.private.applemediaservices`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.corespotlight.internal`, `com.apple.private.corewifi`, `com.apple.private.followup`, `com.apple.private.fpsd.client`, `com.apple.private.homekit`, `com.apple.private.musicd.client`, `com.apple.private.nsurlsession.impersonate`, `com.apple.private.nsurlsession.perform-media-downloads`, `com.apple.private.nsurlsession.set-task-priority`, `com.apple.private.ubiquity-additional-kvstore-identifiers`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.private.userprofiles.read`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.process-state`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.springboard.remote-alert`, `com.apple.symptom_analytics.query`, `com.apple.telephony.cupolicy-rw-access`, `com.apple.wifi.manager-access`, `fairplay-client`

</details>

## Management profile keys

- `allowMusicService (com.apple.applicationaccess)`: If false, disables the Music service and reverts the Music app to classic mode. macOS 10.12 and later. Apple does not say whether this stops itunescloudd. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.itunescloudd` (agent): `/System/Library/LaunchAgents/com.apple.itunescloudd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Its files on disk

## Discuss itunescloudd

Seen it use too much CPU, or know what is missing here? [Open an issue about itunescloudd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=itunescloudd%3A%20&process=itunescloudd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22itunescloudd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/itunescloudd.md)
