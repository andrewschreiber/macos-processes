---
name: "KeyboardSettingsIntents"
summary: "Probably offers Keyboard settings as App Intents actions, so other parts of macOS can open or change them outside System Settings."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/KeyboardSettingsIntents.appex/Contents/MacOS/KeyboardSettingsIntents"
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

# KeyboardSettingsIntents

Probably offers Keyboard settings as App Intents actions, so other parts of macOS can open or change them outside System Settings.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | System Settings \> Keyboard |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about KeyboardSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22KeyboardSettingsIntents%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=KeyboardSettingsIntents%3A%20&process=KeyboardSettingsIntents) |

## What it does

This sandboxed app extension in the system ExtensionKit folder links Apple's AppIntents framework, which Apple says serves features such as Spotlight and Shortcuts, and its signing identifier ties it to System Settings' Keyboard extension. No source found describes this process itself, so its exact actions are not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.systempreferences.KeyboardSettingsExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/KeyboardSettingsIntents.appex/Contents/MacOS/KeyboardSettingsIntents`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.security.app-sandbox`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss KeyboardSettingsIntents

Seen it use too much CPU, or know what is missing here? [Open an issue about KeyboardSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=KeyboardSettingsIntents%3A%20&process=KeyboardSettingsIntents) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22KeyboardSettingsIntents%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/keyboardsettingsintents.md)
