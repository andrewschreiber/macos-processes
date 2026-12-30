---
name: "RemindersIntentsExtension"
summary: "Probably handles Reminders requests from Siri and Shortcuts without the full Reminders app."
summary_basis: inferred
path: "/System/Applications/Reminders.app/Contents/PlugIns/RemindersIntentsExtension.appex/Contents/MacOS/RemindersIntentsExtension"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# RemindersIntentsExtension

Probably handles Reminders requests from Siri and Shortcuts without the full Reminders app.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Reminders, Siri, Shortcuts |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about RemindersIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22RemindersIntentsExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=RemindersIntentsExtension%3A%20&process=RemindersIntentsExtension) |

## What it does

This extension inside Apple's Reminders app links the Intents framework, and Apple's developer documentation says SiriKit loads an app's Intents extension to handle the intents it supports. Its entitlements cover remindd, the Reminders background service, and invalidating timelines, which probably lets it refresh widgets; no Apple page describing this specific extension was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.reminders.macOSIntentsExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Reminders.app/Contents/PlugIns/RemindersIntentsExtension.appex/Contents/MacOS/RemindersIntentsExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Siri requests and Shortcuts actions that rely on it would probably fail. (inferred)

## Why it gets busy

- Probably starts when Siri or a shortcut asks to add, find or change reminders. (inferred)

## What it can reach

- **Entitlements:** 15, among them private user data (3), Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its sandbox entitlements allow outgoing connections; which servers it contacts, if any, is not known.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.allow.overridable`, `com.apple.security.personal-information.addressbook`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.application-identifier`, `com.apple.chrono.invalidate-timelines`, `com.apple.private.accounts.allaccounts`, `com.apple.private.coreservices.cangetcurrentactivityinfo`, `com.apple.private.intents.extension`, `com.apple.private.remindd`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss RemindersIntentsExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about RemindersIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=RemindersIntentsExtension%3A%20&process=RemindersIntentsExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22RemindersIntentsExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/remindersintentsextension.md)
