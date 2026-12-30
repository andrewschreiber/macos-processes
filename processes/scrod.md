---
name: "scrod"
summary: "Part of VoiceOver, the Mac's built-in screen reader, probably handling its output, such as speech and braille."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/ScreenReader.framework/Frameworks/ScreenReaderOutput.framework/Resources/scrod"
kind: agent
launchd_labels: ["com.apple.scrod"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# scrod

Part of VoiceOver, the Mac's built-in screen reader, probably handling its output, such as speech and braille.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/scrod)

## Normal or not?

A 2015 post on Apple's accessibility developer list says scrod ran only while VoiceOver was on; this was not confirmed for current macOS.

## Is scrod a virus?

The genuine scrod is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.scrod"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ScreenReader.framework/Frameworks/ScreenReaderOutput.framework/Resources/scrod`.

## Can I disable scrod?

- Probably VoiceOver output, such as speech or a connected braille display. People who rely on it could lose access to the Mac. (inferred)

**Supported way to turn it off.** System Settings \> Accessibility \> VoiceOver, or Command-F5, turns VoiceOver on or off.

## What does scrod do?

It is a launchd agent for the logged-in user and offers the Mach service com.apple.scrod, which security reports tie to VoiceOver and the private ScreenReader framework. The output role is inferred from its location in ScreenReaderOutput.framework and its Bluetooth, braille translation and audio entitlements; Apple has no man page for it.

**Starts.** On demand.

**Connected with.** VoiceOver, Accessibility settings, Braille displays used with VoiceOver.

**History.** It was already present in 2015, according to a post on an Apple developer mailing list. Security reports say its service has required clients to hold a specific private Apple entitlement since macOS 26.2.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceAppleEvents`, keyboard and mouse events, microphone, `kTCCServiceSystemPolicyDocumentsFolder`, `kTCCServiceVoiceBanking`.
- **Entitlements:** 29, among them private user data (2), protected system storage (1), security controls (1), kernel and hardware (2), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.scrod`.

<details><summary>All 29 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.allow-prompting`

**Protected system storage**

- `com.apple.private.security.storage.Notes`

**Security controls**

- `com.apple.private.amfi.version-restriction`

**Kernel and hardware**

- `com.apple.hid.manager.user-access-privileged`
- `com.apple.security.iokit-user-client-class`

**Network and iCloud**

- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`

**Other**

- `com.apple.BTServer.programmaticPairing`
- `com.apple.accessibility.AccessibilityPersonalVoiceUsageOverride`
- `com.apple.accessibility.BrailleTranslationService-access`
- `com.apple.application-identifier`
- `com.apple.assistant.dictation.prerecorded`
- `com.apple.bluetooth.system`
- `com.apple.coreaudio.app-tap`
- `com.apple.coreaudio.private.SystemWideTap`
- `com.apple.generativeexperiences.summarization`
- `com.apple.keyboardservices.textreplacement.allow`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.audio.interprocess-tap`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.security.application-groups`
- `com.apple.security.device.audio-input`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.shortcuts.background-running`
- `com.apple.shortcuts.library-read-access`
- `com.apple.voicebanking.services`

</details>

## launchd jobs

- `com.apple.scrod` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.scrod.plist`

## Security history

- [CVE-2025-43530](https://support.apple.com/en-us/125886), fixed in macOS Tahoe 26.2: An app may be able to access sensitive user data. Apple names the component VoiceOver, not this process.

## Discussion elsewhere

1. [New macOS TCC Bypass Vulnerability Allow Attackers to Access Sensitive User Data](https://cybersecuritynews.com/macos-tcc-attack-bypass-vulnerability/) (cybersecuritynews.com, 2026-01-06): Explains the privacy bypass through scrod and the macOS 26.2 fix.
2. [Bypassing TCC Protection in macOS: User Data at Risk](https://uzcert.uz/en/bypassing-tcc-protection-in-macos-user-data-at-risk/) (uzcert.uz): Security advisory on the same flaw and the change to entitlement and audit token checks.

## What is missing

Why it gets busy, fixes specific to this process, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about scrod](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=scrod%3A%20&process=scrod) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22scrod%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
