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

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Focus, Do Not Disturb |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about DoNotDisturbAppIntents](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DoNotDisturbAppIntents%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DoNotDisturbAppIntents%3A%20&process=DoNotDisturbAppIntents) |

## What it does

This sandboxed ExtensionKit extension in the system folder links the AppIntents and private DoNotDisturb frameworks, and has no known launchd job, so the system probably starts it on demand. Its private entitlements cover Do Not Disturb mode assertions and settings requests, which suggests that it can turn a Focus on or off and work with Focus settings.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.donotdisturb.DoNotDisturbAppIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/DoNotDisturbAppIntents.appex/Contents/MacOS/DoNotDisturbAppIntents`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Focus actions requested through App Intents would probably fail. (inferred)

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.private.donotdisturb.mode.assertion.client-identifiers`, `com.apple.private.donotdisturb.settings.request.client-identifiers`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`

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

## Discuss DoNotDisturbAppIntents

Seen it use too much CPU, or know what is missing here? [Open an issue about DoNotDisturbAppIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DoNotDisturbAppIntents%3A%20&process=DoNotDisturbAppIntents) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DoNotDisturbAppIntents%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/donotdisturbappintents.md)
