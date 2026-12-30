---
name: "BiometricsAndPasswordSettingsAppIntentsExtension"
summary: "Probably offers Touch ID & Password settings actions to App Intents features such as Shortcuts, Siri and Spotlight."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/BiometricsAndPasswordSettingsAppIntentsExtension.appex/Contents/MacOS/BiometricsAndPasswordSettingsAppIntentsExtension"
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

# BiometricsAndPasswordSettingsAppIntentsExtension

Probably offers Touch ID & Password settings actions to App Intents features such as Shortcuts, Siri and Spotlight.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Touch ID & Password settings |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about BiometricsAndPasswordSettingsAppIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BiometricsAndPasswordSettingsAppIntentsExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BiometricsAndPasswordSettingsAppIntentsExtension%3A%20&process=BiometricsAndPasswordSettingsAppIntentsExtension) |

## What it does

This sandboxed ExtensionKit extension links LocalAuthentication, the framework for Touch ID and password checks, and a private Sharing unlock manager entitlement suggests it can read or change the Apple Watch unlock setting. No public page describing it was found, so its exact actions are not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.BiometricsAndPasswordSettingsAppIntentsExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/BiometricsAndPasswordSettingsAppIntentsExtension.appex/Contents/MacOS/BiometricsAndPasswordSettingsAppIntentsExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.private.sharing.unlock-manager`, `com.apple.security.app-sandbox`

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

## Discuss BiometricsAndPasswordSettingsAppIntentsExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about BiometricsAndPasswordSettingsAppIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BiometricsAndPasswordSettingsAppIntentsExtension%3A%20&process=BiometricsAndPasswordSettingsAppIntentsExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BiometricsAndPasswordSettingsAppIntentsExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/biometricsandpasswordsettingsappintentsextension.md)
