---
name: "assistant_cdmd"
summary: "Handles natural language understanding for Siri and other internal Apple teams, working out what a request means."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/ContinuousDialogManagerService.framework/assistant_cdmd"
kind: agent
launchd_labels: ["com.apple.assistant_cdmd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# assistant\_cdmd

Handles natural language understanding for Siri and other internal Apple teams, working out what a request means.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Siri |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about assistant\_cdmd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22assistant_cdmd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=assistant_cdmd%3A%20&process=assistant_cdmd) |

## What it does

Apple's man page calls it the CDM/NLX Daemon; it runs as a launch agent for the logged-in user and offers the Mach service com.apple.assistant.cdm. Its entitlements cover Contacts suggestions, the Shortcuts library, Siri vocabulary and on-device model assets, which suggests that it matches requests against personal names and shortcuts.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.assistant_cdmd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ContinuousDialogManagerService.framework/assistant_cdmd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.26 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Siri probably cannot interpret requests. ([inferred](https://manp.gs/mac/1/assistant_cdmd))
- Other Apple features may also be affected; the man page does not name the other internal teams it serves. ([inferred](https://manp.gs/mac/1/assistant_cdmd))

**Supported way to turn it off.** System Settings \> Siri \> Turn Off Siri. Apple does not say whether the process still runs for its other internal clients.

## Why it gets busy

- Probably when Siri receives a request. (inferred)
- Probably when Siri language models or other assets are updated and reloaded; its entitlements cover model assets and Trial data. (inferred)

## What you can do

- If you do not use Siri, click System Settings \> Siri \> Turn Off Siri. No source confirms that this stops the process. **Risk:** Siri stops working and may need setup again if turned back on. ([inferred](https://support.apple.com/guide/mac-help/mchl3fd7fc15/mac))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, media library.
- **Entitlements:** 24, among them private user data (1), protected system storage (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.assistant.cdm`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.MobileAssetGenerativeModels`, `com.apple.private.security.storage.SiriFeatureStore`, `com.apple.private.security.storage.SiriVocabulary`, `com.apple.private.security.storage.triald`

**Other:** `application-identifier`, `com.apple.assistant.settings`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.generativeexperiences.availabilityService`, `com.apple.modelcatalog.full-access`, `com.apple.modelmanager.inference`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.e5rt.sharing-e5-bundles-allowed`, `com.apple.private.imcore.spi.database-access`, `com.apple.private.suggestions.contacts`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.shortcuts.library-read-access`, `com.apple.siri.VoiceShortcuts.xpc`, `com.apple.siri.client_lite`, `com.apple.trial.client`, `com.apple.uservault`, `platform-application`

</details>

## Management profile keys

- `Enabled (declaration com.apple.configuration.siri.settings)`: If false, disables Siri on supervised Macs with macOS 26.4 or later. Apple does not mention this process. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/sirisettings.json))
- `AllowSiriAI (declaration com.apple.configuration.siri.settings)`: If false, disables features specific to Siri AI on macOS 27 or later. Its effect on this process is not documented. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/sirisettings.json))
- `allowAssistant (payload com.apple.applicationaccess)`: If false, disables Siri. Available from macOS 14, deprecated in macOS 26.4 in favor of the Siri settings declaration. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.assistant_cdmd` (agent): `/System/Library/LaunchAgents/com.apple.assistant_cdmd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss assistant\_cdmd

Seen it use too much CPU, or know what is missing here? [Open an issue about assistant\_cdmd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=assistant_cdmd%3A%20&process=assistant_cdmd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22assistant_cdmd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/assistant_cdmd.md)
