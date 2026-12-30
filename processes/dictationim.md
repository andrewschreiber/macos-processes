---
name: "DictationIM"
summary: "Runs the on-screen part of system-wide Dictation and carries out recognized spoken commands."
summary_basis: documented
path: "/System/Library/Input Methods/DictationIM.app/Contents/MacOS/DictationIM"
kind: agent
launchd_labels: ["com.apple.DictationIM"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# DictationIM

Runs the on-screen part of system-wide Dictation and carries out recognized spoken commands.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Dictation, Voice Control, Keyboard settings, Start Dictation in the Edit menu |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about DictationIM](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DictationIM%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DictationIM%3A%20&process=DictationIM) |

## What it does

An input method whose man page says it registers the spoken commands that fit the interface's current state with the embedded speech recognition engine. Launched mainly by the Input Method system, it is a launchd agent running as the logged-in user.

**History.** The man page in macOS 27.3 is dated November 29, 2016. No source found says when the process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.inputmethod.ironwood"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Input Methods/DictationIM.app/Contents/MacOS/DictationIM`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The system-wide Dictation interface and its spoken commands. ([documented](https://manp.gs/mac/8/DictationIM))
- Probably parts of Voice Control. The process uses the VoiceControl framework, has a Voice Control entitlement and offers a CommandAndControl service. (inferred)

**Supported way to turn it off.** Turn off Dictation in System Settings \> Keyboard \> Dictation. Voice Control is separate.

## Why it gets busy

**Normal or not?** One troubleshooting blog says it can end when idle and restart for the next dictation, so coming and going is not in itself a fault.

## What you can do

- If standard Dictation is unavailable, check whether Voice Control is on. Apple says Voice Control replaces it while on. **Risk:** Turning Voice Control off removes spoken control of the Mac. Do not do this if the user depends on it. ([documented](https://support.apple.com/guide/mac-help/mh40584/mac))
- If Dictation does not respond, check in Keyboard settings that it is on and that the language, shortcut and microphone are correct. **Risk:** Low. Language or shortcut changes affect how Dictation starts and what it recognizes. ([documented](https://support.apple.com/en-gb/guide/mac-help/-mchlc480652b/mac))
- For failures after idle time, one blog extends a hidden idle timeout, then runs: killall DictationIM **Risk:** May stop dictation in progress. The hidden setting is one author's advice, not Apple's. ([reported](https://pochanglab.com/en/blog/macos-dictation-unresponsive-architecture))

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, contacts, microphone, all files (Full Disk Access).
- **Entitlements:** 23, among them private user data (1), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.DictationIM.feedback`, `com.apple.DictationIM.startup`, `com.apple.speech.CommandAndControl.utility`.
- **Network:** Apple says Keyboard settings show whether general dictation is processed on the device or sent to Siri servers. No source found says whether DictationIM itself connects.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.universalaccess`

**Other:** `com.apple.private.CommandCreator`, `com.apple.private.SkyLight.accessibility.ui`, `com.apple.private.accessibility.accessProtectedContent`, `com.apple.private.accessibility.copyVoiceOverInfo`, `com.apple.private.accessibility.forceBundleLoad`, `com.apple.private.accessibility.remoteDeviceContent`, `com.apple.private.accessibility.sendVoiceOverCommand`, `com.apple.private.admin.writeconfig`, `com.apple.private.assistant.client`, `com.apple.private.assistant.dictation`, `com.apple.private.assistant.dictation.prerecorded`, `com.apple.private.assistant.settings`, `com.apple.private.dprivacyd.allow`, `com.apple.private.launchpad.list`, `com.apple.private.siri.setup`, `com.apple.private.skylight.event-tap.direct-touch`, `com.apple.private.voicecontrol.speechrecognition.api`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.shortcuts.background-running`, `com.apple.shortcuts.library-read-access`, `com.apple.telephonyutilities.callservicesd`

</details>

## Management profile keys

- `allowDictation`: In the com.apple.applicationaccess payload, false disallows dictation input. Available since macOS 10.13, now deprecated in favor of the com.apple.configuration.keyboard.settings declaration. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `forceOnDeviceOnlyDictation`: In the com.apple.applicationaccess payload. If true, dictation cannot connect to Siri servers. Available since macOS 14.0. Deprecated in 26.4 in favor of the com.apple.configuration.intelligence.settings declaration. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.DictationIM` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.DictationIM.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [feat(mac): start the dictation built into macOS from Dictate](https://github.com/celestinryf/notes-desktop/pull/210) (github.com, 2026-12-11): An app starting DictationIM through the startDictation: action, tested on a macOS 26 virtual machine.
2. [Fixing Chronic macOS Dictation Failures Structurally: A Practical Runbook](https://pochanglab.com/en/blog/macos-dictation-unresponsive-architecture) (pochanglab.com, 2026-04-04): How DictationIM, corespeechd and coreaudiod may lose sync, and an undocumented idle timeout setting.

## Not known yet

- Result of removing it
- Why it gets busy
- Its files on disk

## Discuss DictationIM

Seen it use too much CPU, or know what is missing here? [Open an issue about DictationIM](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DictationIM%3A%20&process=DictationIM) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DictationIM%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/dictationim.md)
