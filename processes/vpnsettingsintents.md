---
name: "VpnSettingsIntents"
summary: "Probably provides VPN settings actions to App Intents features such as Shortcuts. No Apple or third-party description was found."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/VpnSettingsIntents.appex/Contents/MacOS/VpnSettingsIntents"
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

# VpnSettingsIntents

Probably provides VPN settings actions to App Intents features such as Shortcuts. No Apple or third-party description was found.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about VpnSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22VpnSettingsIntents%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=VpnSettingsIntents%3A%20&process=VpnSettingsIntents) |

## What it does

This sandboxed extension in the system ExtensionKit folder links Apple's AppIntents framework, and its signing identifier, under NetworkExtensionSettingsUI, suggests that it belongs to the VPN settings interface. Its listed entitlements include none for network access or VPN control, so it probably does not carry VPN traffic.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.NetworkExtensionSettingsUI.VpnSettingsIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/VpnSettingsIntents.appex/Contents/MacOS/VpnSettingsIntents`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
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

## Discuss VpnSettingsIntents

Seen it use too much CPU, or know what is missing here? [Open an issue about VpnSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=VpnSettingsIntents%3A%20&process=VpnSettingsIntents) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22VpnSettingsIntents%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/vpnsettingsintents.md)
