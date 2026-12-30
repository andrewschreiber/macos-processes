---
name: "PasswordSettingsAppIntentsExtension"
summary: "Probably offers actions from Apple's password settings or Passwords app to App Intents features such as Shortcuts and Spotlight."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/PasswordSettingsAppIntentsExtension.appex/Contents/MacOS/PasswordSettingsAppIntentsExtension"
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

# PasswordSettingsAppIntentsExtension

Probably offers actions from Apple's password settings or Passwords app to App Intents features such as Shortcuts and Spotlight.

macOS 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/passwordsettingsappintentsextension)

## Is PasswordSettingsAppIntentsExtension a virus?

The genuine PasswordSettingsAppIntentsExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.Passwords.PasswordSettingsAppIntentsExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/PasswordSettingsAppIntentsExtension.appex/Contents/MacOS/PasswordSettingsAppIntentsExtension`.

## What does PasswordSettingsAppIntentsExtension do?

This sandboxed extension in the system ExtensionKit folder links AppIntents and ExtensionFoundation, and its signing identifier starts with com.apple.Passwords. No launchd job is known for it, and no source found names its actions.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Passwords app.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.private.appintents.attribution.bundle-identifier`
- `com.apple.security.app-sandbox`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about PasswordSettingsAppIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PasswordSettingsAppIntentsExtension%3A%20&process=PasswordSettingsAppIntentsExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PasswordSettingsAppIntentsExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
