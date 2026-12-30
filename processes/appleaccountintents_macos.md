---
name: "AppleAccountIntents_macOS"
summary: "Probably an Apple extension that offers the system actions for the signed-in Apple Account through App Intents."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/AppleAccountIntents_macOS.appex/Contents/MacOS/AppleAccountIntents_macOS"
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

# AppleAccountIntents\_macOS

Probably an Apple extension that offers the system actions for the signed-in Apple Account through App Intents.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about AppleAccountIntents\_macOS](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleAccountIntents_macOS%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleAccountIntents_macOS%3A%20&process=AppleAccountIntents_macOS) |

## What it does

This sandboxed ExtensionKit extension in the system folder has no known launchd job, links the App Intents, Accounts and Apple ID sign-on frameworks, and has private entitlements for all accounts and App Intents attribution. No public source was found that lists its actions or says what calls it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AppleAccountIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/AppleAccountIntents_macOS.appex/Contents/MacOS/AppleAccountIntents_macOS`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 7. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.accounts.allaccounts`, `com.apple.private.accounts.bundleidspoofing`, `com.apple.private.appintents-attribution-override`, `com.apple.private.appintents-bundle-absolute-paths`, `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.security.app-sandbox`, `com.apple.security.exception.mach-lookup.global-name`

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

## Discuss AppleAccountIntents\_macOS

Seen it use too much CPU, or know what is missing here? [Open an issue about AppleAccountIntents\_macOS](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleAccountIntents_macOS%3A%20&process=AppleAccountIntents_macOS) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleAccountIntents_macOS%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/appleaccountintents_macos.md)
