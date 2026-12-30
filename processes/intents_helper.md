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

macOS 13 to 27 · Macs and VMs · XPC service

[Web page with charts](https://usesour.com/docs/macos/intents_helper)

## Why is intents\_helper using so much CPU?

- The Shortcuts app is running. Users reported high CPU use together with lsd, one of them on macOS 13.5.1. ([discussions.apple.com](https://web.archive.org/web/20261116111922/https://discussions.apple.com/thread/255083034), reported, not rechecked)
- Old Adobe Flash files in the Incompatible Software folder, according to one user. The cause is not confirmed. ([discussions.apple.com](https://web.archive.org/web/20261116111922/https://discussions.apple.com/thread/255083034), reported, not rechecked)

## What you can do

- Quit the Shortcuts app. One user said intents\_helper and lsd both went away and did not return when Shortcuts was reopened. **Risk:** A running shortcut may stop before it finishes. The user said the result could be a coincidence. ([discussions.apple.com](https://web.archive.org/web/20261116112244/https://discussions.apple.com/thread/253398014), reported, not rechecked)
- Look in /System/Volumes/Data/Incompatible Software/ for old Adobe Flash files. One user on macOS 13.5.1 removed them, restarted, and said the high CPU use ended. **Risk:** One user's report. They used sudo rm, which cannot be undone and can destroy other data if the path is wrong. Back up first. ([discussions.apple.com](https://web.archive.org/web/20261116111922/https://discussions.apple.com/thread/255083034), reported, not rechecked)

## Is intents\_helper a virus?

The genuine intents\_helper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.intents.intents-helper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Intents.framework/XPCServices/intents_helper.xpc/Contents/MacOS/intents_helper`.

## Can I disable intents\_helper?

- Siri and Shortcuts may fail to find or show actions that apps offer through Intents. (inferred)

## What does intents\_helper do?

This XPC service inside Intents.framework has no launchd job that was found, and Apple does not appear to document it by name. Its entitlements cover intent extension discovery, the app registration (Launch Services) database, Siri knowledge and context services, and read access to a service named appprotectiond.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Shortcuts, Siri.

**History.** macOS Sonoma 14 fixed a path handling flaw in Intents, CVE-2023-42961, which Apple added to its security notes on April 7, 2025. The researcher Apple credits wrote that it was in intents\_helper.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 7 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 13. They show what it may do, not what it does.

<details><summary>All 13 entitlements</summary>

**Other**

- `com.apple.appprotectiond.read.access`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.developer.hardened-process`
- `com.apple.intents.extension.discovery`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.process-info`
- `com.apple.siriknowledged`
- `platform-application`
- `seatbelt-profiles`

</details>

## Security history

- [CVE-2023-42961](https://support.apple.com/en-gu/120950), fixed in macOS Sonoma 14: A sandboxed process may be able to circumvent sandbox restrictions. Apple names the component Intents, not this process.

## Discussion elsewhere

1. [intents\_helper and lsd processes taking up too much CPU](https://web.archive.org/web/20261116111922/https://discussions.apple.com/thread/255083034) (Apple Community, 2023, archived copy): A macOS 13.5.1 user ties high CPU use to Shortcuts and describes removing Flash files.
2. [intents\_helper and lsd processes taking up too much CPU](https://web.archive.org/web/20261116112244/https://discussions.apple.com/thread/253398014) (Apple Community, archived copy): An earlier report where quitting Shortcuts seemed to help one user.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about intents\_helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=intents_helper%3A%20&process=intents_helper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22intents_helper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
