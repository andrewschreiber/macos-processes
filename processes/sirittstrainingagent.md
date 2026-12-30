---
name: "SiriTTSTrainingAgent"
summary: "Probably trains custom text-to-speech voices on the Mac, such as a Personal Voice."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/SiriTTSTraining.framework/SiriTTSTrainingAgent"
kind: agent
launchd_labels: ["com.apple.SiriTTSTrainingAgent"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SiriTTSTrainingAgent

Probably trains custom text-to-speech voices on the Mac, such as a Personal Voice.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Personal Voice (probable) |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about SiriTTSTrainingAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SiriTTSTrainingAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SiriTTSTrainingAgent%3A%20&process=SiriTTSTrainingAgent) |

## What it does

This per-user launchd agent in Apple's private SiriTTSTraining framework has entitlements for a voice banking service and its own training permission, so a link to Personal Voice is likely. It links Apple's DuetActivityScheduler framework, which suggests scheduled background work; no Apple page found names it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.SiriTTSTrainingAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SiriTTSTraining.framework/SiriTTSTrainingAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- A new Personal Voice would probably not finish. (inferred)

## Why it gets busy

- Probably when a newly recorded Personal Voice is being processed, which Apple says happens on the device, overnight, while it is charging, locked and on Wi-Fi. ([inferred](https://machinelearning.apple.com/research/personal-voice))

## What you can do

- If you recently recorded a Personal Voice, leave the Mac charging, locked and on Wi-Fi overnight; Apple says the voice can be used by the next day. **Risk:** No data risk; the Personal Voice link is inferred. ([inferred](https://machinelearning.apple.com/research/personal-voice))
- Delete an unwanted Personal Voice in System Settings \> Accessibility \> Personal Voice, which may end related training work. **Risk:** Permanently deletes the Personal Voice and its recordings. ([inferred](https://support.apple.com/en-eg/104993))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access), `kTCCServiceSystemPolicyAppData`, `kTCCServiceVoiceBanking`.
- **Entitlements:** 14, among them private user data (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.SiriTTSTrainingAgent`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Kernel and hardware:** `com.apple.private.kernel.override-cpumon`

**Other:** `application-identifier`, `com.apple.SiriTTSTrainingAgent.training`, `com.apple.application-identifier`, `com.apple.coreaudio.register-internal-aus`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.voicebanking.services`

</details>

## launchd jobs

- `com.apple.SiriTTSTrainingAgent` (agent): `/System/Library/LaunchAgents/com.apple.SiriTTSTrainingAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss SiriTTSTrainingAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about SiriTTSTrainingAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SiriTTSTrainingAgent%3A%20&process=SiriTTSTrainingAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SiriTTSTrainingAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sirittstrainingagent.md)
