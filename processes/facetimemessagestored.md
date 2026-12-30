---
name: "facetimemessagestored"
summary: "Stores carrier voicemails, Live Voicemails and FaceTime video messages for the logged-in user, including copies the Mac Phone app shows."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/FaceTimeMessageStore.framework/facetimemessagestored"
kind: agent
launchd_labels: ["com.apple.facetimemessagestored"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# facetimemessagestored

Stores carrier voicemails, Live Voicemails and FaceTime video messages for the logged-in user, including copies the Mac Phone app shows.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Phone app, Voicemail, Live Voicemail, FaceTime video messages |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about facetimemessagestored](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22facetimemessagestored%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=facetimemessagestored%3A%20&process=facetimemessagestored) |

## What it does

It runs as a per-user launchd agent. Developers who examined live Macs report that it copies voicemails from the iPhone to the Mac on macOS 26 and later.

**History.** The man page for its companion tool, ftmstool, says the tool first appeared in iOS 17.0, watchOS 10.0 and macOS 16.0. Developers report the voicemail store on Macs from macOS 26.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.facetimemessagestored"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FaceTimeMessageStore.framework/facetimemessagestored`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.19 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Voicemails and FaceTime video messages would probably stop arriving or updating. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceLiverpool`, photos.
- **Entitlements:** 62, among them private user data (3), protected system storage (2), kernel and hardware (1), Network and iCloud (15). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.facetimemessagestored`, `com.apple.facetimemessagestored.service`, `com.apple.facetimemessagestored.videomessaging`, `com.apple.private.alloy.facetime.messaging-idswake`.
- **Network:** Its launchd services and entitlements point to Apple push notifications, identity services messaging and iCloud (CloudKit), which probably deliver and sync messages. No source found lists its servers.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.modify`, `com.apple.private.tcc.manager.access.read`

**Protected system storage:** `com.apple.private.security.storage.CallHistory`, `com.apple.private.security.storage.FaceTime`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-extended-share-access`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.spi`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.high-priority`, `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.CallHistory.sync.allow`, `com.apple.CallKit.call-directory`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.coreaudio.allow-amr-decode`, `com.apple.coreaudio.allow-amr-encode`, `com.apple.developer.sensitivecontentanalysis.client`, `com.apple.developer.usersafety.client`, `com.apple.duet.activityscheduler.allow`, `com.apple.mediaanalysisd.client`, `com.apple.nano.nanoregistry.generalaccess`, `com.apple.private.CallHistory.read-write`, `com.apple.private.accounts.allaccounts`, `com.apple.private.appintents.allowed-bundle-identifiers`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.attribution.explicitly-assumed-identities`, `com.apple.private.attribution.implicitly-assumed-identity`, `com.apple.private.biome.writer`, `com.apple.private.corespotlight.bundleid`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.necp.policies`, `com.apple.private.screentime-communication`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sqlite.sqlite-encryption`, `com.apple.private.suggestions.contacts`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.application-groups`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.ts.identity-services-receive-file`, `com.apple.security.ts.mobile-keybag-access`, `com.apple.security.ts.tmpdir`, `com.apple.sensitivecontentanalysis.service`, `com.apple.trustkit.frauddefensed`, `com.apple.usersafety.service`, `platform-application`

</details>

## Files

- `~/Library/Group Containers/group.com.apple.FaceTime/com.apple.facetimemessagestored/Data Store/FaceTimeMessageStore-local.sqlitedb`: Core Data SQLite message database, reported on macOS 26 and later, with its write-ahead log beside it. ([source](https://github.com/mattt/iMCP/issues/252))
- `Assets folder beside the database`: Message media, reported as .amr, .m4a and .MOV. On macOS 27.2, carrier voicemails were seen as audio-only .MOV files. ([source](https://github.com/mattt/iMCP/pull/253))

## launchd jobs

- `com.apple.facetimemessagestored` (agent): `/System/Library/LaunchAgents/com.apple.facetimemessagestored.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Feature request: Visual Voicemail service (list, transcripts, and audio for carrier and FaceTime voicemails)](https://github.com/mattt/iMCP/issues/252) (GitHub, 2026-09-28): Describes the database, message table and media file layout, checked on a live Mac.
2. [Add Visual Voicemail service](https://github.com/mattt/iMCP/pull/253) (GitHub, 2026-09-28): Tests on macOS 27.2, including the changed carrier voicemail format and missing transcripts.
3. [FTMSTOOL(8)](https://manp.gs/mac/1/ftmstool) (manp.gs, 2024-12-31): Copy of Apple's man page for the companion command-line tool. It names the message types stored.
4. [arraypress/swift-call-log](https://github.com/arraypress/swift-call-log) (GitHub): Shows how the voicemail store sits next to call history, and that reading it needs Full Disk Access.
5. [Add FaceTime Messages](https://github.com/abrignoni/iLEAPP/pull/2652) (GitHub, 2026-11-01): Forensic parser for the iOS database, with tests on how records match media files.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss facetimemessagestored

Seen it use too much CPU, or know what is missing here? [Open an issue about facetimemessagestored](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=facetimemessagestored%3A%20&process=facetimemessagestored) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22facetimemessagestored%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/facetimemessagestored.md)
