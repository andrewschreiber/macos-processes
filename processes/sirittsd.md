---
name: "sirittsd"
summary: "The text-to-speech daemon that produces Siri's spoken voice and handles Siri voice downloads."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/SiriTTSService.framework/sirittsd"
kind: agent
launchd_labels: ["com.apple.sirittsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# sirittsd

The text-to-speech daemon that produces Siri's spoken voice and handles Siri voice downloads.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Siri spoken responses, Siri voice selection |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about sirittsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sirittsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sirittsd%3A%20&process=sirittsd) |

## What it does

This launchd agent runs for the logged-in user and offers the Mach service com.apple.sirittsd, which the better-say developer reports programs can reach through Apple's private SiriTTSService framework. Its entitlements also cover Apple's model catalog and model inference, but no source found explains how it uses them.

**History.** Rogue Amoeba lists com.apple.sirittsd as one of two sources of Siri audio on macOS 14 and later, and com.apple.speech.speechsynthesisd for macOS 12 and earlier. This does not show when the process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.sirittsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SiriTTSService.framework/sirittsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.36 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Siri's spoken replies would probably be silent. ([inferred](https://github.com/Dan2552/better-say))
- On iOS 27.2.1, not macOS, a project that runs iOS on Android phones found Speak Selection silent with this service disabled. The effect on a Mac is not confirmed. ([reported](https://github.com/tiann/iDroid/pull/4388))

**Supported way to turn it off.** System Settings \> Siri \> Responses \> Prefer Silent Responses reduces spoken replies. Turn Off Siri, in the same pane, turns Siri off. No source found confirms that either one stops this process.

## Why it gets busy

- Siri or another client asks it to speak. ([reported](https://github.com/Dan2552/better-say))
- A Siri voice is downloading, about 250 to 300 MB for a named voice per the better-say developer. ([reported](https://github.com/Dan2552/better-say))

## What it can reach

- **Entitlements:** 24, among them protected system storage (2), credentials and keys (1), kernel and hardware (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.sirittsd`.
- **Network:** It has the network client entitlement. The better-say developer reports that Siri voice downloads go through it. No source found names the servers.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.MobileAssetGenerativeModels`, `com.apple.private.security.storage.os_eligibility.readonly`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.kernel.work-interval`

**Network and iCloud:** `com.apple.developer.networking.multipath_extended`, `com.apple.security.network.client`

**Other:** `abs-client`, `application-identifier`, `com.apple.application-identifier`, `com.apple.coreaudio.private.HasMicrophoneInjectionAccess`, `com.apple.coreaudio.register-internal-aus`, `com.apple.generativeexperiences.availabilityService`, `com.apple.modelcatalog.full-access`, `com.apple.modelmanager.inference`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.audio.dark-wake-audio`, `com.apple.private.audio.notification-wake-audio`, `com.apple.private.biome.read-write`, `com.apple.private.coreaudio.borrowaudiosession.allow`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.tailspin.dump-output`, `fairplay-client`

</details>

## launchd jobs

- `com.apple.sirittsd` (agent): `/System/Library/LaunchAgents/com.apple.sirittsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [fwprep: keep SiriTTS available on demand for speech synthesis](https://github.com/tiann/iDroid/pull/4388) (GitHub, 2026-12-22): Tests speech with the service disabled and enabled, in an iOS guest on Android, not a Mac.
2. [better-say](https://github.com/Dan2552/better-say) (GitHub): Explains how a command-line tool uses the daemon for Siri voices, and that private interface's limits.
3. [Working with audio from special and hidden sources](https://rogueamoeba.com/support/knowledgebase/?showArticle=Misc-HiddenSources&product=SoundSource) (Rogue Amoeba Support): Shows which processes play Siri and other system speech on each macOS version.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss sirittsd

Seen it use too much CPU, or know what is missing here? [Open an issue about sirittsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sirittsd%3A%20&process=sirittsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sirittsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sirittsd.md)
