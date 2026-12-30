---
name: "VoiceOver"
summary: "The Mac's built-in screen reader speaks and brailles the screen and lets people control the Mac with keyboard commands and gestures."
summary_basis: documented
path: "/System/Library/CoreServices/VoiceOver.app/Contents/MacOS/VoiceOver"
kind: agent
launchd_labels: ["com.apple.VoiceOver"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# VoiceOver

The Mac's built-in screen reader speaks and brailles the screen and lets people control the Mac with keyboard commands and gestures.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/voiceover)

## Why is VoiceOver using so much CPU?

- Safari stops responding while VoiceOver is on; AppleVis users report that VoiceOver's own energy, CPU or memory use jumps during these freezes. ([applevis.com](https://www.applevis.com/bugs/mac/safari-webkit-applications-can-become-unresponsive-when-using-voiceover), reported, not rechecked)
- On-Device Mode for image descriptions is first turned on and downloads supporting files. ([support.apple.com](https://support.apple.com/guide/voiceover/vocbaf20181f/mac), documented)

## What you can do

- If Safari hangs while VoiceOver is on, press Command-F5 to turn VoiceOver off, then again to turn it on. AppleVis users report that this can end the freeze. **Risk:** No speech or braille output while off; the freeze can come back. ([applevis.com](https://www.applevis.com/bugs/mac/safari-webkit-applications-can-become-unresponsive-when-using-voiceover), reported, not rechecked)
- If a setting causes trouble, open VoiceOver Utility, choose File \> Export Preferences, then use the File menu to reset basic, custom or all preferences. **Risk:** Customizations are lost; after a basic or full reset, a portable preferences drive must be set up again. ([support.apple.com](https://support.apple.com/en-au/guide/voiceover/vo27926/10/mac/27), documented)
- If you cannot undo a setting, turn VoiceOver on and hold Shift for at least 5 seconds to start Recovery Mode. Choose File \> Reset All VoiceOver Preferences in VoiceOver Utility, then turn VoiceOver off and on. **Risk:** All preferences return to defaults; export them first if you can. ([support.apple.com](https://support.apple.com/en-au/guide/voiceover/vo27926/10/mac/27), documented)

## Is VoiceOver a virus?

The genuine VoiceOver is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.VoiceOver"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/VoiceOver.app/Contents/MacOS/VoiceOver`.

## Can I disable VoiceOver?

- Spoken and brailled screen descriptions stop, and a blind user may be unable to use the Mac. ([support.apple.com](https://support.apple.com/en-ca/guide/deployment/depe3493u8ap/web), inferred)
- Its keyboard commands and gestures probably stop working. ([support.apple.com](https://support.apple.com/en-ca/guide/deployment/depe3493u8ap/web), inferred)

**Supported way to turn it off.** System Settings \> Accessibility \> VoiceOver, or press Command-F5

## What does VoiceOver do?

It runs as a launchd agent for the logged-in user, not as root, and can also describe images in apps and on websites. Its entitlements cover protected accessibility content and screen capture without a prompt, so broad screen access is by design.

**Starts.** On demand.

**Connected with.** System Settings \> Accessibility \> VoiceOver, VoiceOver Utility, Command-F5 shortcut, Braille displays, Image descriptions.

**History.** A developer forum user reports that macOS 15 moved the settings file into a group container. A WebKit engineer says macOS 26 fixed a bug that skipped text before some marked-up web content.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, contacts, keyboard and mouse events, screen recording, all files (Full Disk Access), `kTCCServiceVoiceBanking`.
- **Entitlements:** 49, among them private user data (2), protected system storage (1), credentials and keys (2), kernel and hardware (2), Network and iCloud (9). They show what it may do, not what it does.
- **Mach services:** `com.apple.VoiceOver.running`, `com.apple.VoiceOver.startup`.
- **Network:** Image descriptions use Apple Intelligence by default. On-Device Mode keeps image processing entirely on the Mac but needs an internet connection once, to download supporting files. The entitlements also include iCloud and Apple push notification access, but no source found explains their use.

<details><summary>All 49 entitlements</summary>

**Private user data**

- `com.apple.private.contacts`
- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.universalaccess`

**Credentials and keys**

- `com.apple.private.applecredentialmanager.allow`
- `com.apple.private.applecredentialmanager.devicerestrictedmode.allow`

**Kernel and hardware**

- `com.apple.private.hid.client.event-dispatch`
- `com.apple.private.hid.client.event-monitor`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.device-configuration.effective-configuration-ids.read`

**Other**

- `com.apple.accessibility.AccessibilityPersonalVoiceUsageOverride`
- `com.apple.accessibility.image-explorer.client`
- `com.apple.application-identifier`
- `com.apple.generativeexperiences.generativeexperiencessession`
- `com.apple.private.SkyLight.accessibility.ui`
- `com.apple.private.accessibility.accessProtectedContent`
- `com.apple.private.accessibility.constResponsiblePid`
- `com.apple.private.accessibility.forceBundleLoad`
- `com.apple.private.accessibility.inspection`
- `com.apple.private.accessibility.remoteDeviceContent`
- `com.apple.private.accessibility.scrod`
- `com.apple.private.accessibility.visuals`
- `com.apple.private.admin.writeconfig.voiceover`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.change-daemon-config`
- `com.apple.private.corewifi.readonly`
- `com.apple.private.photoanalysisd.access`
- `com.apple.private.screencapturekit.noprompt`
- `com.apple.private.security.container-required`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.skylight.event-tap.direct-touch`
- `com.apple.private.skylight.unconditional-activation`
- `com.apple.private.sociallayer.accessibility`
- `com.apple.private.sociallayer.highlights`
- `com.apple.private.speech.synthesis.custom.voices.allow`
- `com.apple.private.translation`
- `com.apple.private.windowmanager`
- `com.apple.security.application-groups`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.system-container`
- `com.apple.security.temporary-exception.audio-unit-host`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`

</details>

## Files

- `~/Library/Group Containers/group.com.apple.VoiceOver/Library/Preferences/com.apple.VoiceOver4/default.plist`: Settings on macOS 15, as reported by a developer forum user. ([source](https://developer.apple.com/forums/thread/790283))
- `~/Library/Preferences/com.apple.VoiceOver4/default.plist`: Settings before macOS 15, according to the same forum post. ([source](https://developer.apple.com/forums/thread/790283))

## Management profile keys

- `voiceOverOnOffKey (payload com.apple.universalaccess)`: True enables VoiceOver; the default is false. ([source](https://atlc-prod-rno.apple.com/story/250015089))

## launchd jobs

- `com.apple.VoiceOver` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.VoiceOver.plist`

## Security history

- [CVE-2025-43530](https://support.apple.com/en-us/125886), fixed in macOS Tahoe 26.2: An app may be able to access sensitive user data.

## Discussion elsewhere

1. [AX: VoiceOver does not announce text preceding some phrasing elements](https://bugs.webkit.org/show_bug.cgi?id=286267) (WebKit Bugzilla, 2025-01-20): Shows which web markup made VoiceOver skip text, and that macOS 26, not Safari, brought the fix.
2. [MacOS Sequoia support for VoiceOver AppleScript automation](https://developer.apple.com/forums/thread/790283) (Apple Developer Forums): For people who automate VoiceOver testing: the settings file's location change in macOS 15.
3. [Safari and WebKit Applications Can Become Unresponsive When Using VoiceOver](https://www.applevis.com/bugs/mac/safari-webkit-applications-can-become-unresponsive-when-using-voiceover) (AppleVis): Community bug tracker page on the long-running Safari freezes, with user reports and workarounds.

## What is missing

How to tell normal work from a problem, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about VoiceOver](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=VoiceOver%3A%20&process=VoiceOver) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22VoiceOver%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
