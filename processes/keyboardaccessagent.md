---
name: "KeyboardAccessAgent"
summary: "Probably runs Full Keyboard Access, the accessibility feature for operating the Mac with the keyboard instead of a mouse or trackpad."
summary_basis: inferred
path: "/System/Library/CoreServices/KeyboardAccessAgent.app/Contents/MacOS/KeyboardAccessAgent"
kind: agent
launchd_labels: ["com.apple.KeyboardAccessAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# KeyboardAccessAgent

Probably runs Full Keyboard Access, the accessibility feature for operating the Mac with the keyboard instead of a mouse or trackpad.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Full Keyboard Access, Accessibility \> Keyboard settings |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about KeyboardAccessAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22KeyboardAccessAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=KeyboardAccessAgent%3A%20&process=KeyboardAccessAgent) |

## What it does

This launchd agent runs as the logged-in user, links Apple's ScreenReader and ScreenReaderCore frameworks, and holds private accessibility and keyboard event entitlements. The link to Full Keyboard Access is an inference: no Apple page that we found names the process, its macOS 10.15 man page says only "Controls Keyboard Access", and macOS 27.3 has no man page for it.

**History.** Already present in macOS 10.15 Catalina, where a generated list of launchd services includes it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.KeyboardAccessAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/KeyboardAccessAgent.app/Contents/MacOS/KeyboardAccessAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Full Keyboard Access would probably stop working, including its focus highlight and keyboard commands. (inferred)

**Supported way to turn it off.** System Settings \> Accessibility \> Keyboard \> Full Keyboard Access turns the feature off; whether the process then exits is not confirmed.

## What you can do

- If a focus highlight appears around screen items and you do not use Full Keyboard Access, turn it off in System Settings \> Accessibility \> Keyboard. **Risk:** People who rely on the keyboard lose that way to navigate. ([documented](https://support.apple.com/guide/mac-help/mchlc06d1059))
- To restore the default shortcuts, click the Info button next to Full Keyboard Access, scroll to the bottom, and click Restore Defaults. **Risk:** Resets custom shortcuts and removes those for advanced commands. ([documented](https://support.apple.com/guide/mac-help/mchlc06d1059))

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, contacts, keyboard and mouse events, screen recording, all files (Full Disk Access).
- **Entitlements:** 33, among them private user data (2), protected system storage (1), kernel and hardware (2), Network and iCloud (6). They show what it may do, not what it does.
- **Mach services:** `com.apple.KeyboardAccessAgent.running`, `com.apple.KeyboardAccessAgent.startup`.
- **Network:** Its entitlements allow Apple push notifications and iCloud services, for undocumented purposes.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.universalaccess`

**Kernel and hardware:** `com.apple.private.hid.client.event-dispatch`, `com.apple.private.hid.client.event-monitor`

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`

**Other:** `com.apple.application-identifier`, `com.apple.generativeexperiences.generativeexperiencessession`, `com.apple.private.SkyLight.accessibility.ui`, `com.apple.private.accessibility.accessProtectedContent`, `com.apple.private.accessibility.constResponsiblePid`, `com.apple.private.accessibility.forceBundleLoad`, `com.apple.private.accessibility.inspection`, `com.apple.private.accessibility.remoteDeviceContent`, `com.apple.private.accessibility.visuals`, `com.apple.private.admin.writeconfig.voiceover`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.change-daemon-config`, `com.apple.private.photoanalysisd.access`, `com.apple.private.screencapturekit.noprompt`, `com.apple.private.security.container-required`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.windowmanager`, `com.apple.security.application-groups`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.system-container`, `com.apple.security.temporary-exception.audio-unit-host`

</details>

## launchd jobs

- `com.apple.KeyboardAccessAgent` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.KeyboardAccessAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Its files on disk

## Discuss KeyboardAccessAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about KeyboardAccessAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=KeyboardAccessAgent%3A%20&process=KeyboardAccessAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22KeyboardAccessAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/keyboardaccessagent.md)
