---
name: "AXVisualSupportAgent"
summary: "Accessibility agent that reportedly owns the macOS 27.3 menu bar icon for apps controlling other apps."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/UniversalAccess.framework/Versions/A/Resources/AXVisualSupportAgent.app/Contents/MacOS/AXVisualSupportAgent"
kind: agent
launchd_labels: ["com.apple.accessibility.AXVisualSupportAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AXVisualSupportAgent

Accessibility agent that reportedly owns the macOS 27.3 menu bar icon for apps controlling other apps.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | System & App Protection Override indicator in the menu bar, Accessibility zoom keyboard shortcuts (user report) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about AXVisualSupportAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AXVisualSupportAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AXVisualSupportAgent%3A%20&process=AXVisualSupportAgent) |

## What it does

It runs as the logged-in user from Apple's private UniversalAccess framework. Third-party developers report that it owns the fallback menu bar icon for System & App Protection Override, and its Live Activity and menu bar entitlements fit that. Its frameworks and entitlements also cover text to speech, screen capture, audio input and input events. That suggests wider accessibility work, but no Apple description of the process was found.

**History.** User reports go back to macOS Catalina. Apple says macOS 27.3 added the lasting indicator for System & App Protection Override, which third-party developers tie to this agent.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessibility.AXVisualSupportAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/UniversalAccess.framework/Versions/A/Resources/AXVisualSupportAgent.app/Contents/MacOS/AXVisualSupportAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 3 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The System & App Protection Override indicator would probably not appear, so you could miss one app controlling another. (inferred)
- Keyboard shortcuts for spoken text may stop working, as the launchd job provides the Mach service com.apple.speech.synthesis.SpeakingHotKeyPort. (inferred)

## Why it gets busy

- One MacBook Air M2 owner reported about 1 GB of memory use, with no confirmed cause. ([reported](https://web.archive.org/web/20261118121200/https://discussions.apple.com/thread/254698250), not rechecked)
- One macOS Catalina user reported memory growing slowly over about a week of uptime and linked it to the zoom keyboard shortcuts setting. ([reported](https://copyprogramming.com/howto/what-is-axvisualsupportagent-and-why-does-it-eat-my-ram), not rechecked)
- It can send accessibility text queries to other apps; macOS 26.6.2 logs show one timing out as an Electron app crashed. ([reported](https://github.com/pingdotgg/t3code/issues/17476))

**Normal or not?** On macOS 27.3, a lasting indicator is expected while apps, including those Apple says are granted access by device management, actively use System & App Protection Override.

## What you can do

- In System Settings \> Privacy & Security \> System & App Protection Override, remove any app that should not control other apps. **Risk:** Apple warns that the app might not work as expected. ([documented](https://support.apple.com/en-us/149699))
- If memory keeps growing, test with "Use keyboard shortcuts to zoom" off in the Accessibility zoom settings. **Risk:** You lose the zoom keyboard shortcuts. This is one old report, not a confirmed fix. ([reported](https://copyprogramming.com/howto/what-is-axvisualsupportagent-and-why-does-it-eat-my-ram), not rechecked)

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, keyboard and mouse events, microphone, screen recording, `kTCCServiceVoiceBanking`.
- **Entitlements:** 35, among them private user data (2), protected system storage (2), kernel and hardware (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.accessibility.AXVisualSupportAgent`, `com.apple.accessibility.AXVisualSupportAgent.running`, `com.apple.accessibility.AXVisualSupportAgent.startup`, `com.apple.speech.synthesis.SpeakingHotKeyPort`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.check-by-audit-token`

**Protected system storage:** `com.apple.private.security.storage.universalaccess`, `com.apple.rootless.critical`

**Kernel and hardware:** `com.apple.private.hid.client.event-dispatch`, `com.apple.private.hid.client.event-filter`, `com.apple.private.hid.client.event-monitor`, `com.apple.private.hid.client.service-protected`, `com.apple.private.hid.manager.client`

**Other:** `com.apple.accessibility.AccessibilityPersonalVoiceUsageOverride`, `com.apple.corespeech.corespeechd.xpc`, `com.apple.corespeech.xpc`, `com.apple.private.SkyLight.accessibility.ui`, `com.apple.private.accessibility.accessProtectedContent`, `com.apple.private.accessibility.forceBundleLoad`, `com.apple.private.accessibility.remoteDeviceContent`, `com.apple.private.accessibility.visuals`, `com.apple.private.activitykit.ephemeralActivityRequester`, `com.apple.private.activitykit.unboundedActivityRequester`, `com.apple.private.corespeech.corespeechd.xpc`, `com.apple.private.corespeech.xpc`, `com.apple.private.menubar.allow`, `com.apple.private.menubar.disable-user-hiding`, `com.apple.private.menubar.hide-live-activity-settings`, `com.apple.private.screencapturekit.noprompt`, `com.apple.private.screencapturekit.suppress-screen-indicator`, `com.apple.private.sessionkit.custom-platter-target`, `com.apple.private.sessionkit.sessionRequest`, `com.apple.private.skylight.event-tap.direct-touch`, `com.apple.private.speech.synthesis.custom.voices.allow`, `com.apple.security.device.audio-input`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.files.user-selected.read-only`, `com.apple.security.temporary-exception.audio-unit-host`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`

</details>

## launchd jobs

- `com.apple.accessibility.AXVisualSupportAgent` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.accessibility.AXVisualSupportAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[Bug\]: macOS main-process crash in accessibility line-range handling (SIGTRAP)](https://github.com/pingdotgg/t3code/issues/17476) (GitHub, 2026-10-09): Logs show the agent querying text in an Electron app as it crashed; the root cause was not established.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss AXVisualSupportAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about AXVisualSupportAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AXVisualSupportAgent%3A%20&process=AXVisualSupportAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AXVisualSupportAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/axvisualsupportagent.md)
