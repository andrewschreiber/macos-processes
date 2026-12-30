---
name: "CalculatorWidget"
summary: "Probably the widget extension of Apple's Calculator app, likely supplying a widget or control shown outside the app."
summary_basis: inferred
path: "/System/Applications/Calculator.app/Contents/PlugIns/CalculatorWidget.appex/Contents/MacOS/CalculatorWidget"
kind: app extension
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CalculatorWidget

Probably the widget extension of Apple's Calculator app, likely supplying a widget or control shown outside the app.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Calculator |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about CalculatorWidget](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CalculatorWidget%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CalculatorWidget%3A%20&process=CalculatorWidget) |

## What it does

It is stored inside Calculator.app, has no known launchd job, links WidgetKit, SwiftUI and AppIntents, and lists only the app sandbox entitlement. No Apple page or independent report about it was found, so its exact function is not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.calculator.CalculatorWidget"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Calculator.app/Contents/PlugIns/CalculatorWidget.appex/Contents/MacOS/CalculatorWidget`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Any Calculator widget or control it supplies would probably not load or update. (inferred)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.security.app-sandbox`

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

## Discuss CalculatorWidget

Seen it use too much CPU, or know what is missing here? [Open an issue about CalculatorWidget](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CalculatorWidget%3A%20&process=CalculatorWidget) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CalculatorWidget%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/calculatorwidget.md)
