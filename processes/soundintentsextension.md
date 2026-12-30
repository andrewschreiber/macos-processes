---
name: "SoundIntentsExtension"
summary: "Probably runs Sound settings actions, such as changing the output device, for Shortcuts, Siri and controls, outside System Settings."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/SoundIntentsExtension.appex/Contents/MacOS/SoundIntentsExtension"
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

# SoundIntentsExtension

Probably runs Sound settings actions, such as changing the output device, for Shortcuts, Siri and controls, outside System Settings.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | System Settings \> Sound, Shortcuts, Siri, Control Center |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about SoundIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SoundIntentsExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SoundIntentsExtension%3A%20&process=SoundIntentsExtension) |

## What it does

It links App Intents and WidgetKit, and its signing identifier places it under Sound Settings. Its entitlements let it list audio devices, set the output device, and read and write NVRAM; no Apple page describing it was found.

**History.** An Apple Community thread shows a component named SoundIntents in macOS Sequoia 15.5; its first appearance is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Sound-Settings.SoundIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/SoundIntentsExtension.appex/Contents/MacOS/SoundIntentsExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably its Sound actions and controls. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: microphone.
- **Entitlements:** 14, among them private user data (1), kernel and hardware (4). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Kernel and hardware:** `com.apple.private.iokit.ioresources.setproperty`, `com.apple.private.iokit.nvram-read-access`, `com.apple.private.iokit.nvram-write-access`, `com.apple.private.iokit.system-nvram-allow`

**Other:** `com.apple.avfoundation.allow-system-wide-context`, `com.apple.avfoundation.allows-access-to-device-list`, `com.apple.avfoundation.allows-set-output-device`, `com.apple.chrono.effectiveContainerBundleIdentifier`, `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.private.audio.interprocess-tap`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Files

- `~/Library/Containers/com.apple.Sound-Settings.SoundIntents`: Sandbox container, as named in an Apple Community reply about macOS Sequoia 15.5.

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

## Discuss SoundIntentsExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about SoundIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SoundIntentsExtension%3A%20&process=SoundIntentsExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SoundIntentsExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/soundintentsextension.md)
