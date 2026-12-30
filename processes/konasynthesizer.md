---
name: "KonaSynthesizer"
summary: "Probably the speech engine extension behind the Eloquence voices, which VoiceOver and other spoken text features can use."
summary_basis: inferred
path: "/System/iOSSupport/System/Library/ExtensionKit/Extensions/KonaSynthesizer.appex/Contents/MacOS/KonaSynthesizer"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# KonaSynthesizer

Probably the speech engine extension behind the Eloquence voices, which VoiceOver and other spoken text features can use.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | VoiceOver, Read & Speak (Accessibility settings), Eloquence voices |
| macOS versions | 13, 14, 15, 26, 27. In 13, 14, 15 at `/System/Library/PrivateFrameworks/TextToSpeechKonaSupport.framework/Versions/A/PlugIns/KonaSynthesizer.appex/Contents/MacOS/KonaSynthesizer` |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about KonaSynthesizer](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22KonaSynthesizer%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=KonaSynthesizer%3A%20&process=KonaSynthesizer) |

## What it does

This sandboxed Apple app extension has a system voice provider entitlement, links Apple's TextToSpeechKonaSupport framework, and has no launchd job of its own. The Eclectic Light Company lists it among the AudioUnit-Speech extensions on macOS Sequoia, and the Eloquence link rests on a third-party project saying Apple's Eloquence engine comes from the TextToSpeechKona framework.

**History.** Speech Central reports Eloquence voices on the Mac since macOS 13; no source found says when this process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ax.KonaTTSSupport.KonaSynthesizer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/iOSSupport/System/Library/ExtensionKit/Extensions/KonaSynthesizer.appex/Contents/MacOS/KonaSynthesizer`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.16 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Eloquence voices would probably not speak, which matters most to VoiceOver users who chose one. (inferred)

## Why it gets busy

- Probably when a feature speaks text with an Eloquence voice. (inferred)

## What you can do

- If it misbehaves during speech, choosing a non-Eloquence voice in System Settings \> Accessibility \> Read & Speak \> System voice may help. **Risk:** Speech sounds different; not confirmed to stop the process. ([inferred](https://support.apple.com/en-gb/guide/mac-help/spch638/mac))

## What it can reach

- **Entitlements:** 7. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.accessibility.systemvoiceprovider`, `com.apple.security.app-sandbox`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.ts.ipc-posix-shm`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss KonaSynthesizer

Seen it use too much CPU, or know what is missing here? [Open an issue about KonaSynthesizer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=KonaSynthesizer%3A%20&process=KonaSynthesizer) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22KonaSynthesizer%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/konasynthesizer.md)
