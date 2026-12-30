---
name: "PrintCenterWidgetExtension.macOS"
summary: "Probably draws Print Center's print job status outside the app's own window, as a widget or Live Activity."
summary_basis: inferred
path: "/System/Applications/Utilities/Print Center.app/Contents/PlugIns/PrintCenterWidgetExtension.macOS.appex/Contents/MacOS/PrintCenterWidgetExtension.macOS"
kind: app extension
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PrintCenterWidgetExtension.macOS

Probably draws Print Center's print job status outside the app's own window, as a widget or Live Activity.

macOS 26, 27 · Seen in a VM, not yet on a Mac · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/printcenterwidgetextension.macos)

## Why it gets busy

- Probably a print job starting, progressing or finishing, which requires redrawing the status. (inferred)

## Is PrintCenterWidgetExtension.macOS a virus?

The genuine PrintCenterWidgetExtension.macOS is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.printcenter.PrintCenterWidget"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Utilities/Print Center.app/Contents/PlugIns/PrintCenterWidgetExtension.macOS.appex/Contents/MacOS/PrintCenterWidgetExtension.macOS`.

## Can I disable PrintCenterWidgetExtension.macOS?

- The print status widget or Live Activity would probably be missing or out of date. (inferred)

## What does PrintCenterWidgetExtension.macOS do?

This sandboxed app extension inside Apple's Print Center uses WidgetKit and ActivityKit, and an app group entitlement lets it share data with related Apple code. No Apple page describing it was found.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Print Center, Printing.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 27)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All 3 entitlements</summary>

**Other**

- `com.apple.security.app-sandbox`
- `com.apple.security.application-groups`
- `platform-application`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Tahoe Print Center perma-spams menubar](https://talk.tidbits.com/t/tahoe-print-center-perma-spams-menubar/33385) (TidBITS Talk, 2026-05-01): Users compare a print icon that stays in the menu bar; the process is not named.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about PrintCenterWidgetExtension.macOS](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PrintCenterWidgetExtension.macOS%3A%20&process=PrintCenterWidgetExtension.macOS) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PrintCenterWidgetExtension.macOS%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
