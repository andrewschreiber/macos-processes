---
name: "siriknowledged"
summary: "Probably keeps the personal knowledge Siri uses to understand requests, such as names, vocabulary and conversation context."
summary_basis: inferred
path: "/usr/libexec/siriknowledged"
kind: agent
launchd_labels: ["com.apple.siriknowledged"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# siriknowledged

Probably keeps the personal knowledge Siri uses to understand requests, such as names, vocabulary and conversation context.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Siri |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about siriknowledged](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22siriknowledged%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=siriknowledged%3A%20&process=siriknowledged) |

## What it does

This per-user launchd agent has no man page or Apple description that we found, so its purpose is inferred from its launchd job, entitlements and frameworks. Its Mach services cover entity matching, vocabulary administration, conversation context and reference resolution, and its entitlements allow access to contacts, calendars, HomeKit, Find My and significant locations, which suggests that it matches spoken names to a user's own data.

**History.** A MacRumors thread reports it crashing on macOS High Sierra, so it dates from at least macOS 10.13.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.siriknowledged"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/siriknowledged`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.58 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Siri may fail to recognize personal names and terms, or to follow references to earlier conversation. (inferred)

**Supported way to turn it off.** System Settings \> Siri \> Turn Off Siri. No source confirms that this also stops the process.

## What you can do

- If LockDown Browser still reports siriknowledged after you try its kill button, open Activity Monitor, choose View \> All Processes, select siriknowledged, click X and choose Force Quit. **Risk:** None named by the source; Siri requests in progress may fail, and launchd may restart it. ([reported](https://uca.teamdynamix.com/TDClient/1923/Portal/KB/PrintArticle?ID=172600))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, `kTCCServiceLiverpool`, media library, `kTCCServiceWillow`.
- **Entitlements:** 57, among them private user data (5), protected system storage (5), Network and iCloud (12). They show what it may do, not what it does.
- **Mach services:** 8, for example `com.apple.siri.conversation_context_module`, `com.apple.siri.inference.EntityMatcher.admin`, `com.apple.siri.reference_resolution_module`.
- **Network:** Its entitlements allow outgoing connections, iCloud (CloudKit) and Apple Push Notification service, probably to sync Siri data between a user's devices. No source found confirms the exact traffic.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.calendar.calaccessd`, `com.apple.private.contacts`, `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.read`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.CoreKnowledge`, `com.apple.private.security.storage.FindMy`, `com.apple.private.security.storage.MobileAssetGenerativeModels`, `com.apple.private.security.storage.SiriVocabulary`, `com.apple.rootless.storage.coreknowledge`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.icloud.searchpartyd.beaconmanager`, `com.apple.icloud.searchpartyd.beaconsharing.access`, `com.apple.icloud.searchpartyd.ownersession`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.systemService`, `com.apple.security.network.client`

**Other:** `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.application-identifier`, `com.apple.assistant.settings`, `com.apple.authkit.client.internal`, `com.apple.authkit.client.private`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.homekit`, `com.apple.findmy.findmylocate.friendshipservice`, `com.apple.findmy.findmylocate.locationservice`, `com.apple.findmy.findmylocate.settings`, `com.apple.frontboard.launchapplications`, `com.apple.generativeexperiences.availabilityService`, `com.apple.locationd.effective_bundle`, `com.apple.private.accounts.allaccounts`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.assets.change-daemon-config`, `com.apple.private.attribution.implicitly-assumed-identity`, `com.apple.private.feedbacklogger`, `com.apple.private.homekit`, `com.apple.private.homekit.assistant-identifiers`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.files.user-selected.read-only`, `com.apple.siri.embeddedspeech`, `com.apple.siri.orchestration.capabilities`, `com.apple.symptom_diagnostics.report`, `com.apple.trial.client`

</details>

## launchd jobs

- `com.apple.siriknowledged` (agent): `/System/Library/LaunchAgents/com.apple.siriknowledged.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Siri detected as running on Mac](https://uca.teamdynamix.com/TDClient/1923/Portal/KB/PrintArticle?ID=172600) (University of Central Arkansas, 2026-04-23): University help desk steps for when LockDown Browser detects Siri on a Mac, including force quitting siriknowledged.
2. [siriknowledged crashing anyone seen this](https://forums.macrumors.com/threads/siriknowledged-crashing-anyone-seen-this.2051122) (MacRumors Forums): An old user report of repeated High Sierra crashes, with no confirmed cause found.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Its files on disk

## Discuss siriknowledged

Seen it use too much CPU, or know what is missing here? [Open an issue about siriknowledged](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=siriknowledged%3A%20&process=siriknowledged) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22siriknowledged%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/siriknowledged.md)
