---
name: "Siri"
summary: "The Siri app, running in the background so you can call Siri. On macOS 27, users report it also draws Spotlight."
summary_basis: reported
path: "/System/Library/CoreServices/Siri.app/Contents/MacOS/Siri"
kind: agent
launchd_labels: ["com.apple.Siri.agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Siri

The Siri app, running in the background so you can call Siri. On macOS 27, users report it also draws Spotlight.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions |
| Connected with | Siri, Siri AI in Spotlight (Command-Space), Siri icon in the menu bar, "Hey Siri" voice activation, System Settings \> Siri |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about Siri](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Siri%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Siri%3A%20&process=Siri) |

## What it does

launchd keeps it running as the agent com.apple.Siri.agent for the logged-in user, with Mach services for Siri activation and invocation, frameworks for the Siri interface and result snippets, and entitlements including microphone and Bluetooth access. On macOS 27 with Siri AI, Apple lets you ask Siri from Spotlight with Command-Space, which fits the user reports.

**History.** Siri came to the Mac with macOS Sierra in September 2016. On macOS 27, users report that the process showing the Spotlight interface is now named Siri instead of Spotlight.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Siri"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Siri.app/Contents/MacOS/Siri`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Spotlight interface on macOS 27. A user who killed the process saw the Spotlight menu bar item flash. ([reported](https://news.ycombinator.com/item?id=49786609))
- Probably the Siri window and calling Siri from the menu bar, keyboard or by voice, because this job owns those services. (inferred)

**Supported way to turn it off.** System Settings \> Siri \> Turn Off Siri turns off the assistant, but users report that the process still runs on macOS 27.

## Why it gets busy

**Normal or not?** On macOS 27, users report that it keeps running after Siri is turned off, so its presence alone is not a sign of a problem. The genuine file is /System/Library/CoreServices/Siri.app/Contents/MacOS/Siri, with the signing identifier com.apple.Siri.

## What you can do

- To stop using Siri, click Turn Off Siri in System Settings \> Siri. **Risk:** Siri stops answering and may need setup again later. On macOS 27, users report that the process keeps running. ([documented](https://support.apple.com/en-in/guide/mac-help/mchl3fd7fc15))
- To leave Siri AI but keep Siri, click Turn Off Siri in System Settings \> Siri, then click Turn On Siri and select Use Siri Classic. **Risk:** You lose Siri AI features, such as asking Siri from Spotlight. Apple does not say this lowers the process's resource use. ([documented](https://support.apple.com/guide/mac-help/mchlb66b4ad6/mac))

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, contacts, calendars, photos, `kTCCServicePhotosAdd`, reminders, `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyDocumentsFolder`, `kTCCServiceSystemPolicyDownloadsFolder`.
- **Entitlements:** 81, among them private user data (4), protected system storage (6), credentials and keys (1), kernel and hardware (2), Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.Siri.running`, `com.apple.siri.activation`, `com.apple.siri.invoke`.
- **Network:** Apple says Siri needs an internet connection and may send certain data to Apple to process requests. No source found shows which connections this process makes itself.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`, `com.apple.security.personal-information.calendars`, `com.apple.security.personal-information.location`

**Protected system storage:** `com.apple.private.security.storage.FindMy`, `com.apple.private.security.storage.Mail`, `com.apple.private.security.storage.Notes`, `com.apple.private.security.storage.SiriInference`, `com.apple.private.security.storage.os_eligibility.readonly`, `com.apple.private.security.storage.universalaccess`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.iokit.darkwake-control`, `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.icloud.searchpartyd.securelocations.access`, `com.apple.private.aps-connection-initiate`, `com.apple.private.network.socket-delegate`, `com.apple.private.network.system-token-fetch`, `com.apple.security.network.client`

**Other:** `com.apple.assistant.request-dispatcher.uibridge-service`, `com.apple.assistant.uibridge-service`, `com.apple.authkit.client.private`, `com.apple.bluetooth.system`, `com.apple.campo.activation`, `com.apple.developer.maps`, `com.apple.feedbackd.remote-evaluation`, `com.apple.generativeexperiences.ExternalPartnerCredentialStorage`, `com.apple.intents.uiextension.discovery`, `com.apple.locationd.effective_bundle`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.accounts.allaccounts`, `com.apple.private.appleevents.allowedtosend`, `com.apple.private.assistant.analytics`, `com.apple.private.assistant.client`, `com.apple.private.assistant.settings`, `com.apple.private.corerecents`, `com.apple.private.coreservices.cangetcurrentactivityinfo`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.coreservices.canopenactivity`, `com.apple.private.corespeech.corespeechservices`, `com.apple.private.corespeech.xpc`, `com.apple.private.corespeech.xpc.remote`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.feedback.centralized-feedback`, `com.apple.private.iaaccounts`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.launchpad.list`, `com.apple.private.mailservice.all`, `com.apple.private.notificationcenter.menu`, `com.apple.private.notificationcenter.siri`, `com.apple.private.notificationcenter.snippet`, `com.apple.private.notificationcenterui.alerts`, `com.apple.private.notificationcenterui.nchostable`, `com.apple.private.security.container-required`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.siri.setup`, `com.apple.private.speech.synthesis.custom.voices.allow`, `com.apple.private.spotlight.parsec`, `com.apple.private.ssr.voiceprofileservice`, `com.apple.private.viewbridge.window.child.transparent`, `com.apple.private.viewbridge.window.level`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.device.bluetooth`, `com.apple.security.device.microphone`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.scripting-targets`, `com.apple.security.temporary-exception.apple-events`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.sirisuggestions.allow`, `com.apple.symptom_diagnostics.report`, `com.apple.wifi.events`, `com.apple.wifi.set_power`

</details>

## Management profile keys

- `com.apple.configuration.siri.settings: Enabled`: If false, disables Siri. Declarative, macOS 26.4 and later. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/siri.settings.yaml))
- `com.apple.configuration.siri.settings: AllowSiriAI`: If false, disables Siri AI features. macOS 27.0 and later. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/siri.settings.yaml))
- `com.apple.applicationaccess: allowAssistant`: If false, disables Siri. macOS 14.0 and later; deprecated in 26.4 for the declarative Siri settings. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.Siri.agent` (agent): `/System/Library/LaunchAgents/com.apple.Siri.agent.plist`

## Security history

- [CVE-2025-43514](https://support.apple.com/en-us/125886), fixed in macOS Tahoe 26.2: An app may be able to access protected user data. Apple names the component Siri, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Ask HN: Is it impossible to disable Siri on macOS 27?](https://news.ycombinator.com/item?id=49786609) (Hacker News, 2026): Users compare turning Siri off, blocking it in Screen Time, and killing it.
2. [I turned off Siri in macOS 27 — so why is it still running? Here’s what’s happening](https://www.tomsguide.com/ai/i-turned-off-siri-in-macos-27-so-why-is-it-still-running-heres-whats-happening) (Tom's Guide): Explains in plain language why the process stays after Siri is turned off.
3. ["Siri" Processes - Voice Command Interpreter](https://herongyang.com/Mac/Process-Siri-Voice-Command-Interpreter.html) (herongyang.com, 2026): Lists Siri helper executables, such as SiriNCService, without stating a macOS version.

## Not known yet

- Result of removing it
- Why it gets busy
- Its files on disk

## Discuss Siri

Seen it use too much CPU, or know what is missing here? [Open an issue about Siri](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Siri%3A%20&process=Siri) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Siri%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/siri.md)
