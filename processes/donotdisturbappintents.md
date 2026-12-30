---
name: "DoNotDisturbAppIntents"
summary: "Probably offers Focus and Do Not Disturb actions to features such as Shortcuts and Siri through Apple's App Intents framework."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/DoNotDisturbAppIntents.appex/Contents/MacOS/DoNotDisturbAppIntents"
kind: app extension
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# DoNotDisturbAppIntents

Probably offers Focus and Do Not Disturb actions to features such as Shortcuts and Siri through Apple's App Intents framework.

macOS 15, 26, 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/donotdisturbappintents)

## Is DoNotDisturbAppIntents a virus?

The genuine DoNotDisturbAppIntents is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.donotdisturb.DoNotDisturbAppIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/DoNotDisturbAppIntents.appex/Contents/MacOS/DoNotDisturbAppIntents`.

## Can I disable DoNotDisturbAppIntents?

- Focus actions requested through App Intents would probably fail. (inferred)

## What does DoNotDisturbAppIntents do?

This sandboxed ExtensionKit extension in the system folder links the AppIntents and private DoNotDisturb frameworks, and has no known launchd job, so the system probably starts it on demand. Its private entitlements cover Do Not Disturb mode assertions and settings requests, which suggests that it can turn a Focus on or off and work with Focus settings.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Focus, Do Not Disturb.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.

<details><summary>All 5 entitlements</summary>

**Other**

- `com.apple.private.appintents.attribution.bundle-identifier`
- `com.apple.private.donotdisturb.mode.assertion.client-identifiers`
- `com.apple.private.donotdisturb.settings.request.client-identifiers`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about DoNotDisturbAppIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DoNotDisturbAppIntents%3A%20&process=DoNotDisturbAppIntents) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DoNotDisturbAppIntents%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
