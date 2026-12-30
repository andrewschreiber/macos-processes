---
name: "WiFiMacSettingsIntents"
summary: "Probably offers Wi-Fi settings as actions to system features such as Shortcuts, Siri and Spotlight. No public description was found."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/WiFiMacSettingsIntents.appex/Contents/MacOS/WiFiMacSettingsIntents"
kind: app extension
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# WiFiMacSettingsIntents

Probably offers Wi-Fi settings as actions to system features such as Shortcuts, Siri and Spotlight. No public description was found.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Wi-Fi settings, Shortcuts, Siri, Spotlight |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about WiFiMacSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WiFiMacSettingsIntents%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WiFiMacSettingsIntents%3A%20&process=WiFiMacSettingsIntents) |

## What it does

This sandboxed app extension in the system ExtensionKit folder, not a launchd job, links Apple's AppIntents framework, and its signing identifier places it with the Wi-Fi settings extension. Its entitlements let it credit its actions to another bundle, probably Wi-Fi settings.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.wifi-settings-extension.intents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/WiFiMacSettingsIntents.appex/Contents/MacOS/WiFiMacSettingsIntents`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Wi-Fi settings actions in Shortcuts, Siri or Spotlight would probably fail; the Wi-Fi connection itself probably would not. (inferred)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.appintents-attribution-override`, `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.security.app-sandbox`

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

## Discuss WiFiMacSettingsIntents

Seen it use too much CPU, or know what is missing here? [Open an issue about WiFiMacSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WiFiMacSettingsIntents%3A%20&process=WiFiMacSettingsIntents) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WiFiMacSettingsIntents%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/wifimacsettingsintents.md)
