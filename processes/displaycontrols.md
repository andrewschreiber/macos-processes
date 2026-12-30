---
name: "DisplayControls"
summary: "Probably supplies Control Center's display-related controls, such as brightness. No Apple documentation or outside write-up was found."
summary_basis: inferred
path: "/System/Library/CoreServices/ControlCenter.app/Contents/PlugIns/DisplayControls.appex/Contents/MacOS/DisplayControls"
kind: app extension
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# DisplayControls

Probably supplies Control Center's display-related controls, such as brightness. No Apple documentation or outside write-up was found.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Control Center |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about DisplayControls](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DisplayControls%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DisplayControls%3A%20&process=DisplayControls) |

## What it does

This sandboxed app extension inside ControlCenter.app has no known launchd job and links WidgetKit, SwiftUI, AppIntents and Apple's private CoreBrightness, SkyLight and ControlCenter frameworks. Its sandbox exceptions and private SkyLight display control entitlement suggest that it both draws controls and changes display state, but which controls it provides is not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.controls.display"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ControlCenter.app/Contents/PlugIns/DisplayControls.appex/Contents/MacOS/DisplayControls`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 9.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.16 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Display controls in Control Center would probably fail to load, update or respond. (inferred)

## What it can reach

- **Entitlements:** 6. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.SkyLight.displaycontrol`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.apple-events`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-write`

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

## Discuss DisplayControls

Seen it use too much CPU, or know what is missing here? [Open an issue about DisplayControls](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DisplayControls%3A%20&process=DisplayControls) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DisplayControls%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/displaycontrols.md)
