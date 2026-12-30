---
name: "PrefPaneSearchIntent"
summary: "Probably an App Intents extension that lets other parts of macOS search for or open System Settings panes."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/PrefPaneSearchIntent.appex/Contents/MacOS/PrefPaneSearchIntent"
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

# PrefPaneSearchIntent

Probably an App Intents extension that lets other parts of macOS search for or open System Settings panes.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | System Settings |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about PrefPaneSearchIntent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PrefPaneSearchIntent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PrefPaneSearchIntent%3A%20&process=PrefPaneSearchIntent) |

## What it does

This sandboxed ExtensionKit extension ships inside macOS and links Apple's AppIntents and PreferencePanes frameworks. Its entitlements also cover biometrics, local authentication and Apple Intelligence availability, probably to work out which settings apply to this Mac, but no source confirms that.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.PrefPaneSearchIntent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/PrefPaneSearchIntent.appex/Contents/MacOS/PrefPaneSearchIntent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 8. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.generativeexperiences.availability.internal`, `com.apple.generativeexperiences.availabilityService`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.appintents-attribution-override`, `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.private.biometrickit.allow-default`, `com.apple.private.bmk.allow`, `com.apple.security.app-sandbox`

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

## Discuss PrefPaneSearchIntent

Seen it use too much CPU, or know what is missing here? [Open an issue about PrefPaneSearchIntent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PrefPaneSearchIntent%3A%20&process=PrefPaneSearchIntent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PrefPaneSearchIntent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/prefpanesearchintent.md)
