---
name: "SiriAUSP"
summary: "Probably the text-to-speech extension that produces Siri voices when macOS or an app speaks text."
summary_basis: inferred
path: "/System/iOSSupport/System/Library/ExtensionKit/Extensions/SiriAUSP.appex/Contents/MacOS/SiriAUSP"
kind: app extension
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SiriAUSP

Probably the text-to-speech extension that produces Siri voices when macOS or an app speaks text.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Siri voices (probable), Accessibility \> Read & Speak (probable) |
| macOS versions | 14, 15, 26, 27. Not in 13. In 14, 15 at `/System/Library/PrivateFrameworks/TextToSpeech.framework/PlugIns/SiriAUSP.appex/Contents/MacOS/SiriAUSP` |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about SiriAUSP](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SiriAUSP%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SiriAUSP%3A%20&process=SiriAUSP) |

## What it does

This sandboxed extension, stored with the iOS support files, has a signing identifier in Apple's texttospeech group, links AudioToolbox and TextToSpeechBundleSupport, and has entitlements mentioning a system voice provider, Siri text-to-speech assets and voice banking services. No launchd job was found, so it probably starts on demand.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.texttospeech.SiriAUSP"' PID && echo "signed by Apple"
```

Apple's file is at `/System/iOSSupport/System/Library/ExtensionKit/Extensions/SiriAUSP.appex/Contents/MacOS/SiriAUSP`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.15 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Speech using its voices would probably fail or fall back to another voice. (inferred)

## Why it gets busy

- One Apple Community user on macOS 14 reported slow speech and high SiriAUSP memory use, seen only in a search result; the thread did not open. ([reported](https://web.archive.org/web/20261116213531/https://discussions.apple.com/thread/255200309), not rechecked)
- Probably when text is spoken with one of its voices. (inferred)

## What it can reach

- **Entitlements:** 23, among them private user data (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.check-by-audit-token`

**Other:** `com.apple.accessibility.AXSpringBoardServerAccess`, `com.apple.accessibility.systemvoiceprovider`, `com.apple.application-identifier`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sirittsservice.modify-proxy-assets`, `com.apple.security.app-sandbox`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.process-info`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.security.ts.ipc-posix-shm`, `com.apple.trial.client`, `com.apple.voicebanking.services`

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
- What it connects to
- Its files on disk

## Discuss SiriAUSP

Seen it use too much CPU, or know what is missing here? [Open an issue about SiriAUSP](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SiriAUSP%3A%20&process=SiriAUSP) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SiriAUSP%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/siriausp.md)
