---
name: "MessagesActionExtension"
summary: "Probably runs actions that Messages offers to other parts of macOS, such as Shortcuts, through App Intents."
summary_basis: inferred
path: "/System/Applications/Messages.app/Contents/Extensions/MessagesActionExtension.appex/Contents/MacOS/MessagesActionExtension"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MessagesActionExtension

Probably runs actions that Messages offers to other parts of macOS, such as Shortcuts, through App Intents.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Messages |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26, 27) |
| Discuss | [GitHub issues about MessagesActionExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MessagesActionExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MessagesActionExtension%3A%20&process=MessagesActionExtension) |

## What it does

It is a sandboxed extension inside the Messages app, not a launchd job. It links AppIntents and ExtensionFoundation, which suggests an App Intents extension. It also links IMSharedUtilities, a private framework, and has an entitlement to read and write certain shared preferences. No public source was found that says which actions it handles.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.MobileSMS.MessagesActionExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Messages.app/Contents/Extensions/MessagesActionExtension.appex/Contents/MacOS/MessagesActionExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.security.app-sandbox`, `com.apple.security.exception.shared-preference.read-write`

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

## Discuss MessagesActionExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about MessagesActionExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MessagesActionExtension%3A%20&process=MessagesActionExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MessagesActionExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/messagesactionextension.md)
