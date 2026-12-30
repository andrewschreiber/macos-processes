---
name: "CampoRemoteService"
summary: "Draws parts of the Siri AI interface inside other apps, such as the Ask Siri field in a context menu. The Writing Tools hover prompt also connects to it."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/CampoUIServices.framework/Versions/A/XPCServices/CampoRemoteService.xpc/Contents/MacOS/CampoRemoteService"
kind: XPC service
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CampoRemoteService

Draws parts of the Siri AI interface inside other apps, such as the Ask Siri field in a context menu. The Writing Tools hover prompt also connects to it.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Siri AI, Write with Siri, Writing Tools, Ask Siri in context menus |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about CampoRemoteService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CampoRemoteService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CampoRemoteService%3A%20&process=CampoRemoteService) |

## What it does

This XPC service in Apple's private CampoUIServices framework draws the Ask Siri field through ViewBridge, which shows one process's view inside another app, according to a TextMate crash analysis. Its entitlements cover text composition, contacts and calendars, but no source found explains how it uses that access.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.CampoRemoteService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CampoUIServices.framework/Versions/A/XPCServices/CampoRemoteService.xpc/Contents/MacOS/CampoRemoteService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Ask Siri field in the context menu would probably not appear. ([inferred](https://github.com/textmatelives/textmate/issues/94))
- The Writing Tools hover prompt would probably not work. ([inferred](https://github.com/manaflow-ai/cmux/issues/87041))

**Supported way to turn it off.** System Settings \> Siri \> Turn Off Siri. To keep Siri without Siri AI, click Turn On Siri, then Use Siri Classic. No source confirms that either stops this process.

## Why it gets busy

- Moving the pointer across an app's panes. One developer's log (cmux) shows a new connection on each hover. ([reported](https://github.com/manaflow-ai/cmux/issues/87041))
- Right-clicking selected text to use Ask Siri. ([reported](https://github.com/textmatelives/textmate/issues/94))

## What you can do

- If a Tauri or tao based app crashes on hover with NSCampoLightweightUIController in the log, update it. VelaTerm fixed it in 0.3.7, partly by moving to tao 0.37.3. **Risk:** Only helps that app. The AppKit exception may still occur, but should no longer abort it. ([reported](https://github.com/vlinx-io/VelaTerm/issues/187))
- App developers: use a WKWebView subclass that answers NO to allowsWritingToolsAffordance. In one project's test, writingToolsBehavior = none did not suppress the button. **Risk:** Removes the Siri button from the app's web views. Tested by one project on macOS 27.0. ([reported](https://github.com/diffplug/dormouse/pull/825))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars.
- **Entitlements:** 9, among them private user data (3). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`, `com.apple.security.personal-information.calendars`

**Other:** `com.apple.campo-client`, `com.apple.duetexpertd.assistant-actions`, `com.apple.generativeexperiences.textcomposition`, `com.apple.private.appintents.trusted-entity-identifier`, `com.apple.private.suggestions.contacts`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Management profile keys

- `AllowSiriAI (com.apple.configuration.siri.settings)`: If false, disables Siri AI features. From macOS 27.0. Apple does not mention this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/siri.settings.yaml))
- `Enabled (com.apple.configuration.siri.settings)`: If false, disables Siri. From macOS 26.4. Apple does not mention this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/siri.settings.yaml))
- `AllowWritingTools (com.apple.configuration.intelligence.settings)`: If false, disables Writing Tools. From macOS 26.4 on supervised devices. Apple does not mention this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/intelligence.settings.yaml))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Crash on mouse hover on macOS 27: Writing Tools (NSCampoLightweightUIController.m:1429) exception escapes sendEvent:](https://github.com/manaflow-ai/cmux/issues/87041) (GitHub (manaflow-ai/cmux), 2026-12-19): Log lines and stack frames linking hover connections to app crashes, plus other affected apps.
2. [\[BUG\] macOS 27.0.1 crash (SIGABRT) when Writing Tools CampoLightweightUI NSException hits TaoApp::sendEvent: nounwind](https://github.com/vlinx-io/VelaTerm/issues/187) (GitHub (vlinx-io/VelaTerm), 2026-11-19): Why Rust based apps abort on the hover exception, and which update fixed it.
3. [Right-click "Ask Siri" aborts on an unsatisfiable layout constraint](https://github.com/textmatelives/textmate/issues/94) (GitHub (textmatelives/textmate), 2026-09-29): Reproducible crash with a report, and the service's part in the Ask Siri field.
4. [Keep macOS's Siri affordance off Dormouse's webviews](https://github.com/diffplug/dormouse/pull/825) (GitHub (diffplug/dormouse), 2026-09-28): Measures which developer settings suppress the Siri button in web views.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss CampoRemoteService

Seen it use too much CPU, or know what is missing here? [Open an issue about CampoRemoteService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CampoRemoteService%3A%20&process=CampoRemoteService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CampoRemoteService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/camporemoteservice.md)
