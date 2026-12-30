---
name: "CDsAndDvDsSettingsIntents"
summary: "Probably offers the CDs & DVDs settings as App Intents actions for system features such as Siri, Spotlight or Shortcuts."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/CDsAndDvDsSettingsIntents.appex/Contents/MacOS/CDsAndDvDsSettingsIntents"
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

# CDsAndDvDsSettingsIntents

Probably offers the CDs & DVDs settings as App Intents actions for system features such as Siri, Spotlight or Shortcuts.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | System Settings \> CDs & DVDs |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about CDsAndDvDsSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CDsAndDvDsSettingsIntents%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CDsAndDvDsSettingsIntents%3A%20&process=CDsAndDvDsSettingsIntents) |

## What it does

This sandboxed app extension in the system ExtensionKit folder links Apple's AppIntents framework and IOKit, the latter possibly to check for an optical drive, though no source confirms this. No public description of this process was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.CD-DVD-Settings.CDsAndDvDsSettingsIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/CDsAndDvDsSettingsIntents.appex/Contents/MacOS/CDsAndDvDsSettingsIntents`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably only these App Intents actions; no source describes the effect. (inferred)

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
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss CDsAndDvDsSettingsIntents

Seen it use too much CPU, or know what is missing here? [Open an issue about CDsAndDvDsSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CDsAndDvDsSettingsIntents%3A%20&process=CDsAndDvDsSettingsIntents) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CDsAndDvDsSettingsIntents%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/cdsanddvdssettingsintents.md)
