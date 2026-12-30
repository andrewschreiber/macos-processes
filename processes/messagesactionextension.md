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

macOS 13 to 27 · Seen in a VM, not yet on a Mac · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/messagesactionextension)

## Is MessagesActionExtension a virus?

The genuine MessagesActionExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.MobileSMS.MessagesActionExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Messages.app/Contents/Extensions/MessagesActionExtension.appex/Contents/MacOS/MessagesActionExtension`.

## What does MessagesActionExtension do?

It is a sandboxed extension inside the Messages app, not a launchd job. It links AppIntents and ExtensionFoundation, which suggests an App Intents extension. It also links IMSharedUtilities, a private framework, and has an entitlement to read and write certain shared preferences. No public source was found that says which actions it handles.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Messages.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.security.app-sandbox`
- `com.apple.security.exception.shared-preference.read-write`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about MessagesActionExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MessagesActionExtension%3A%20&process=MessagesActionExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MessagesActionExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
