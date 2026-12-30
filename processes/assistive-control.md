---
name: "Assistive Control"
summary: "Probably runs the on-screen panels for Switch Control and the Accessibility Keyboard, for controlling a Mac with switches, a pointer or dwelling."
summary_basis: inferred
path: "/System/Library/Input Methods/Assistive Control.app/Contents/MacOS/Assistive Control"
kind: agent
launchd_labels: ["com.apple.AssistiveControl"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Assistive Control

Probably runs the on-screen panels for Switch Control and the Accessibility Keyboard, for controlling a Mac with switches, a pointer or dwelling.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/assistive-control)

## What you can do

- If nobody needs the Switch Control panel on screen, close it or turn Switch Control off in its settings. **Risk:** Anyone relying on switches loses that way of controlling the Mac. ([support.apple.com](https://support.apple.com/guide/mac-help/mh43181/mac), documented)

## Is Assistive Control a virus?

The genuine Assistive Control is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.inputmethod.AssistiveControl"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Input Methods/Assistive Control.app/Contents/MacOS/Assistive Control`.

## Can I disable Assistive Control?

- Switch Control and its panel would probably stop working. (inferred)
- The Accessibility Keyboard, Dwell actions and custom panels would probably stop working. (inferred)

**Supported way to turn it off.** System Settings \> Accessibility \> Switch Control, and System Settings \> Accessibility \> Keyboard \> Accessibility Keyboard. No source confirms that the process exits when both are off.

## What does Assistive Control do?

This Apple input method app is run by launchd as an agent for the logged-in user, with entitlements to monitor, filter and send input events. No Apple page describing the process itself was found.

**Starts.** On demand.

**Connected with.** Switch Control, Accessibility Keyboard, Dwell, Panel Editor.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, `kTCCServiceAppleEvents`, keyboard and mouse events.
- **Entitlements:** 28, among them private user data (1), protected system storage (1), credentials and keys (3), kernel and hardware (6), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.AssistiveControl.running`, `com.apple.AssistiveControl.startup`, `com.apple.accessibility.AXAssistiveTouchServer`, `com.apple.private.alloy.accessibility.switchcontrol-idswake`, `com.apple.usernotifications.delegate.com.apple.SwitchControl.idc`.
- **Network:** No source lists its connections. Apple says another Apple device on the same Wi-Fi network can control the Mac with its switches; the process probably takes part, given its Apple device messaging entitlements and Switch Control wake service.

<details><summary>All 28 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.universalaccess`

**Credentials and keys**

- `com.apple.private.applecredentialmanager.allow`
- `com.apple.private.applecredentialmanager.devicerestrictedmode.allow`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.private.hid.client.event-dispatch`
- `com.apple.private.hid.client.event-filter`
- `com.apple.private.hid.client.event-monitor`
- `com.apple.private.hid.client.service-protected`
- `com.apple.private.hid.manager.client`
- `com.apple.security.iokit-user-client-class`

**Network and iCloud**

- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.urgent-priority`

**Other**

- `com.apple.bluetooth.nsxpc`
- `com.apple.private.SkyLight.accessibility.ui`
- `com.apple.private.accessibility.constResponsiblePid`
- `com.apple.private.accessibility.forceBundleLoad`
- `com.apple.private.accessibility.remoteDeviceContent`
- `com.apple.private.accessibility.secureTap`
- `com.apple.private.accessibility.visuals`
- `com.apple.private.notificationcenter-system`
- `com.apple.private.skylight.event-tap.direct-touch`
- `com.apple.private.speech.synthesis.custom.voices.allow`
- `com.apple.private.sysdiagnose`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.sharing.Client`
- `com.apple.sharing.appleidauthentication`
- `com.apple.shortcuts.library-read-access`

</details>

## Files

- `~/Library/Application Support/com.apple.AssistiveControl/`: Custom panels, stored as .ascconfig bundles. Reported by NSHipster on macOS Mojave in 2019, not confirmed for newer versions. ([source](https://nshipster.com/accessibility-keyboard/))

## launchd jobs

- `com.apple.AssistiveControl` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.AssistiveControl.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [macOS Accessibility Keyboard](https://nshipster.com/accessibility-keyboard/) (NSHipster, 2019-08-12): Shows the custom panel file format, with examples that run AppleScript.

## What is missing

Why it gets busy, how to tell normal work from a problem, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about Assistive Control](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Assistive%20Control%3A%20&process=Assistive%20Control) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Assistive%20Control%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
