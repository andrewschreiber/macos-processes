---
name: "SiriSuggestionsBookkeepingService"
summary: "Probably keeps the stored records behind Siri's suggestions up to date, but Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/SiriSuggestionsSupport.framework/Versions/A/XPCServices/SiriSuggestionsBookkeepingService.xpc/Contents/MacOS/SiriSuggestionsBookkeepingService"
kind: XPC service
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SiriSuggestionsBookkeepingService

Probably keeps the stored records behind Siri's suggestions up to date, but Apple does not document it.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Siri, Siri Suggestions |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about SiriSuggestionsBookkeepingService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SiriSuggestionsBookkeepingService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SiriSuggestionsBookkeepingService%3A%20&process=SiriSuggestionsBookkeepingService) |

## What it does

This XPC service in Apple's private SiriSuggestionsSupport framework has no launchd job that was found, and links to the SiriSuggestions, SiriRemembers and SiriAutoComplete frameworks. Its entitlements cover Biome data, Siri inference storage and Shortcuts storage.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.siri.SuggestionsBookkeepingService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SiriSuggestionsSupport.framework/Versions/A/XPCServices/SiriSuggestionsBookkeepingService.xpc/Contents/MacOS/SiriSuggestionsBookkeepingService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Supported way to turn it off.** System Settings \> Apple Intelligence & Siri (or Siri): turn off Siri, or choose which apps you get Siri Suggestions for. Apple does not say how either affects this process.

## Why it gets busy

- One user saw very high CPU use in October 2025, apparently on macOS 26, while troubleshooting Obsidian freezes; the cause was not established. ([reported](https://forum.obsidian.md/t/app-is-very-slow-when-navigating-between-notes-on-mac-spinning-beach-ball/94768))

## What you can do

- Turn off Siri in System Settings \> Apple Intelligence & Siri (or Siri); one user reported that the process then went away. **Risk:** You lose Siri. In the report, the Obsidian freezes continued. ([reported](https://forum.obsidian.md/t/app-is-very-slow-when-navigating-between-notes-on-mac-spinning-beach-ball/94768))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSiriAccess`.
- **Entitlements:** 33, among them private user data (2), protected system storage (2), Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections, but which servers it contacts, if any, is not documented.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.read`

**Protected system storage:** `com.apple.private.security.storage.SiriInference`, `com.apple.rootless.storage.shortcuts`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.MobileAsset.SoftwareUpdate`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.assistant.settings`, `com.apple.authkit.client.internal`, `com.apple.intelligenceplatform.View`, `com.apple.internal.intelligenceplatform.use-cases`, `com.apple.itunesstored.private`, `com.apple.linkd.registry`, `com.apple.linkd.transcript.privileged`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.biome.sync`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sqlite.sqlite-encryption`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.siri.VoiceShortcuts.xpc`, `com.apple.siriinferenced`, `com.apple.sirisuggestions.allow`, `com.apple.sirisuggestions.application-id`, `com.apple.trial.client`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- How to tell normal work from a problem
- Its files on disk

## Discuss SiriSuggestionsBookkeepingService

Seen it use too much CPU, or know what is missing here? [Open an issue about SiriSuggestionsBookkeepingService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SiriSuggestionsBookkeepingService%3A%20&process=SiriSuggestionsBookkeepingService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SiriSuggestionsBookkeepingService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sirisuggestionsbookkeepingservice.md)
