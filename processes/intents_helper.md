---
name: "intents_helper"
summary: "Probably does background work for Apple's Intents framework, such as finding app extensions that offer actions to Siri and Shortcuts."
summary_basis: inferred
path: "/System/Library/Frameworks/Intents.framework/XPCServices/intents_helper.xpc/Contents/MacOS/intents_helper"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# intents\_helper

Probably does background work for Apple's Intents framework, such as finding app extensions that offer actions to Siri and Shortcuts.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Shortcuts, Siri |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about intents\_helper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22intents_helper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=intents_helper%3A%20&process=intents_helper) |

## What it does

This XPC service inside Intents.framework has no launchd job that was found, and Apple does not appear to document it by name. Its entitlements cover intent extension discovery, the app registration (Launch Services) database, Siri knowledge and context services, and read access to a service named appprotectiond.

**History.** macOS Sonoma 14 fixed a path handling flaw in Intents, CVE-2023-42961, which Apple added to its security notes on April 7, 2025. The researcher Apple credits wrote that it was in intents\_helper.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.intents.intents-helper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Intents.framework/XPCServices/intents_helper.xpc/Contents/MacOS/intents_helper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 7 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Siri and Shortcuts may fail to find or show actions that apps offer through Intents. (inferred)

## Why it gets busy

- The Shortcuts app is running. Users reported high CPU use together with lsd, one of them on macOS 13.5.1. ([reported](https://web.archive.org/web/20261116111922/https://discussions.apple.com/thread/255083034), not rechecked)
- Old Adobe Flash files in the Incompatible Software folder, according to one user. The cause is not confirmed. ([reported](https://web.archive.org/web/20261116111922/https://discussions.apple.com/thread/255083034), not rechecked)

## What you can do

- Quit the Shortcuts app. One user said intents\_helper and lsd both went away and did not return when Shortcuts was reopened. **Risk:** A running shortcut may stop before it finishes. The user said the result could be a coincidence. ([reported](https://web.archive.org/web/20261116112244/https://discussions.apple.com/thread/253398014), not rechecked)
- Look in /System/Volumes/Data/Incompatible Software/ for old Adobe Flash files. One user on macOS 13.5.1 removed them, restarted, and said the high CPU use ended. **Risk:** One user's report. They used sudo rm, which cannot be undone and can destroy other data if the path is wrong. Back up first. ([reported](https://web.archive.org/web/20261116111922/https://discussions.apple.com/thread/255083034), not rechecked)

## What it can reach

- **Entitlements:** 13. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.appprotectiond.read.access`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.developer.hardened-process`, `com.apple.intents.extension.discovery`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.siriknowledged`, `platform-application`, `seatbelt-profiles`

</details>

## Security history

- [CVE-2023-42961](https://support.apple.com/en-gu/120950), fixed in macOS Sonoma 14: A sandboxed process may be able to circumvent sandbox restrictions. Apple names the component Intents, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [intents\_helper and lsd processes taking up too much CPU](https://web.archive.org/web/20261116111922/https://discussions.apple.com/thread/255083034) (Apple Community, 2023, archived copy): A macOS 13.5.1 user ties high CPU use to Shortcuts and describes removing Flash files.
2. [intents\_helper and lsd processes taking up too much CPU](https://web.archive.org/web/20261116112244/https://discussions.apple.com/thread/253398014) (Apple Community, archived copy): An earlier report where quitting Shortcuts seemed to help one user.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss intents\_helper

Seen it use too much CPU, or know what is missing here? [Open an issue about intents\_helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=intents_helper%3A%20&process=intents_helper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22intents_helper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/intents_helper.md)
