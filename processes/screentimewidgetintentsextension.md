---
name: "ScreenTimeWidgetIntentsExtension"
summary: "Probably supplies the choices, such as which family member to show, when you edit a Screen Time widget."
summary_basis: inferred
path: "/System/Library/CoreServices/Screen Time.app/Contents/PlugIns/ScreenTimeWidgetIntentsExtension.appex/Contents/MacOS/ScreenTimeWidgetIntentsExtension"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ScreenTimeWidgetIntentsExtension

Probably supplies the choices, such as which family member to show, when you edit a Screen Time widget.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Screen Time widgets, Screen Time settings, Family Sharing |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about ScreenTimeWidgetIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenTimeWidgetIntentsExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenTimeWidgetIntentsExtension%3A%20&process=ScreenTimeWidgetIntentsExtension) |

## What it does

This app extension inside Apple's Screen Time app in CoreServices, not a launchd job, links the Intents and FamilyCircle frameworks. Its entitlements cover Screen Time data, usage tracking and family information, and no Apple page found describes it by name.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ScreenTimeWidgetApplication.ScreenTimeWidgetIntentsExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Screen Time.app/Contents/PlugIns/ScreenTimeWidgetIntentsExtension.appex/Contents/MacOS/ScreenTimeWidgetIntentsExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.12 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the family member choice when editing a Screen Time widget. (inferred)

**Supported way to turn it off.** System Settings \> Screen Time \> App & Website Activity turns Screen Time on or off. Whether that also stops this extension is not confirmed.

## What it can reach

- **Entitlements:** 16. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.application-identifier`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.private.accounts.allaccounts`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.familycircle`, `com.apple.private.screen-time`, `com.apple.private.screen-time-settings`, `com.apple.private.screen-time.persistence`, `com.apple.private.screentime-communication`, `com.apple.private.usage-tracking`, `com.apple.security.app-sandbox`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.system-groups`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Use Screen Time widgets in Notification Centre on Mac](https://support.apple.com/en-hk/guide/mac-help/mchl4caa1f5a/12.0/mac/12.0) (support.apple.com): Apple's guide to the widgets this extension probably serves, including size and family member choices.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss ScreenTimeWidgetIntentsExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about ScreenTimeWidgetIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenTimeWidgetIntentsExtension%3A%20&process=ScreenTimeWidgetIntentsExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenTimeWidgetIntentsExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/screentimewidgetintentsextension.md)
