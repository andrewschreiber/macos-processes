---
name: "StorageSettingsIntentsExtension"
summary: "Probably offers Storage settings actions to App Intents features such as Shortcuts, Siri and Spotlight; no Apple page describing it was found."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/StorageSettingsIntentsExtension.appex/Contents/MacOS/StorageSettingsIntentsExtension"
kind: app extension
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# StorageSettingsIntentsExtension

Probably offers Storage settings actions to App Intents features such as Shortcuts, Siri and Spotlight; no Apple page describing it was found.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Storage settings in System Settings |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about StorageSettingsIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22StorageSettingsIntentsExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=StorageSettingsIntentsExtension%3A%20&process=StorageSettingsIntentsExtension) |

## What it does

This sandboxed ExtensionKit extension on the system volume has a signing identifier under com.apple.settings.Storage, links AppIntents, has no known launchd job, and was seen running on macOS 27.3. Two private entitlements concern App Intents attribution, so its actions are probably credited to another bundle, but this is not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.settings.Storage.StorageSettingsIntentsExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/StorageSettingsIntentsExtension.appex/Contents/MacOS/StorageSettingsIntentsExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Storage settings actions or results in Shortcuts, Siri or Spotlight would probably be unavailable (not tested). (inferred)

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

## Discuss StorageSettingsIntentsExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about StorageSettingsIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=StorageSettingsIntentsExtension%3A%20&process=StorageSettingsIntentsExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22StorageSettingsIntentsExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/storagesettingsintentsextension.md)
