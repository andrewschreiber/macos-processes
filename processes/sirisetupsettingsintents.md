---
name: "SiriSetupSettingsIntents"
summary: "Probably an Apple extension that offers Siri setup or settings actions to the system through the App Intents framework."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/SiriSetupSettingsIntents.appex/Contents/MacOS/SiriSetupSettingsIntents"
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

# SiriSetupSettingsIntents

Probably an Apple extension that offers Siri setup or settings actions to the system through the App Intents framework.

macOS 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/sirisetupsettingsintents)

## Is SiriSetupSettingsIntents a virus?

The genuine SiriSetupSettingsIntents is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.SiriSetup.SiriSetupSettingsIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/SiriSetupSettingsIntents.appex/Contents/MacOS/SiriSetupSettingsIntents`.

## What does SiriSetupSettingsIntents do?

It is a sandboxed extension in the system ExtensionKit folder, not a launchd job, links a SiriSetup framework, and has read-only access to some shared preferences. No Apple page or independent article naming it was found, so its exact actions are not known.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Siri.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.

<details><summary>All 4 entitlements</summary>

**Other**

- `com.apple.private.appintents.attribution.bundle-identifier`
- `com.apple.security.app-sandbox`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about SiriSetupSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SiriSetupSettingsIntents%3A%20&process=SiriSetupSettingsIntents) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SiriSetupSettingsIntents%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
