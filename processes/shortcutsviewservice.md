---
name: "ShortcutsViewService"
summary: "Probably shows Shortcuts interface elements, such as the shortcut editor or action dialogs, inside other apps or system windows."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/WorkflowKit.framework/XPCServices/ShortcutsViewService.xpc/Contents/MacOS/ShortcutsViewService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ShortcutsViewService

Probably shows Shortcuts interface elements, such as the shortcut editor or action dialogs, inside other apps or system windows.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Shortcuts |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about ShortcutsViewService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ShortcutsViewService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ShortcutsViewService%3A%20&process=ShortcutsViewService) |

## What it does

This sandboxed XPC service in Apple's private WorkflowKit framework has no launchd job, so another process probably starts it on demand. It links ViewBridge and the Shortcuts editor and action frameworks, and its entitlements cover the camera, microphone, contacts, calendars, photos and Apple events, probably reflecting what shortcut actions can ask for.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.WorkflowKit.ShortcutsViewService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/WorkflowKit.framework/XPCServices/ShortcutsViewService.xpc/Contents/MacOS/ShortcutsViewService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Shortcuts views in other apps or system windows would probably not appear. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceAppleEvents`, calendars, camera, media library, microphone, `kTCCServiceMotion`, photos, `kTCCServicePhotosAdd`, reminders, `kTCCServiceSpeechRecognition`, `kTCCServiceWillow`.
- **Entitlements:** 44, among them private user data (5), credentials and keys (1), Network and iCloud (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`, `com.apple.security.personal-information.calendars`, `com.apple.security.personal-information.photos-library`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `com.apple.application-identifier`, `com.apple.frontboard.launchapplications`, `com.apple.intents.extension.discovery`, `com.apple.intents.uiextension.discovery`, `com.apple.linkd.registry`, `com.apple.linkd.transcript.privileged`, `com.apple.private.appintents.connection`, `com.apple.private.appintents.extension-host`, `com.apple.private.appleevents.allowedtosend`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.email`, `com.apple.private.feedback.drafting`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sessionkit.bypassAuthorizationUI`, `com.apple.private.sessionkit.custom-platter-target`, `com.apple.private.sessionkit.permitMultipleProcessInputs`, `com.apple.private.sessionkit.presentationAssertionRequester`, `com.apple.private.sessionkit.remoteActivityAccessor`, `com.apple.private.sessionkit.sessionRequest`, `com.apple.runningboard.assertions.siri`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.process-state`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.automation.apple-events`, `com.apple.security.device.audio-input`, `com.apple.security.device.camera`, `com.apple.security.files.user-selected.read-write`, `com.apple.security.print`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.shortcuts.file-access-helper`, `com.apple.shortcuts.file-bookmarks`, `com.apple.shortcuts.mac-helper`, `com.apple.siri.VoiceShortcuts.xpc`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss ShortcutsViewService

Seen it use too much CPU, or know what is missing here? [Open an issue about ShortcutsViewService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ShortcutsViewService%3A%20&process=ShortcutsViewService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ShortcutsViewService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/shortcutsviewservice.md)
