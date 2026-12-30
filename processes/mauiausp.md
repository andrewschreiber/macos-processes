---
name: "MauiAUSP"
summary: "Speech extension that generates audio for most Apple text-to-speech voices when an app or accessibility feature reads aloud."
summary_basis: reported
path: "/System/iOSSupport/System/Library/ExtensionKit/Extensions/MauiAUSP.appex/Contents/MacOS/MauiAUSP"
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

# MauiAUSP

Speech extension that generates audio for most Apple text-to-speech voices when an app or accessibility feature reads aloud.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Read & Speak (Spoken Content) in Accessibility settings, Speak selection, Apps that read text aloud with system voices, such as Zotero Read Aloud |
| macOS versions | 14, 15, 26, 27. Not in 13. In 14, 15 at `/System/Library/PrivateFrameworks/TextToSpeechMauiSupport.framework/Versions/A/PlugIns/MauiAUSP.appex/Contents/MacOS/MauiAUSP` |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about MauiAUSP](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MauiAUSP%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MauiAUSP%3A%20&process=MauiAUSP) |

## What it does

A developer who traced this sandboxed extension on macOS 27 reports that each speaking app gets its own instance, and that macOS restarts an exited one for the next utterance. The name is unrelated to Microsoft's .NET MAUI: the signing identifier and system path are Apple's.

**History.** Apple's public API for speech synthesis provider extensions dates from macOS 13. A memory leak here was reported on macOS 27.0.1 in October 2026.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ax.MauiTTSSupport.MauiAUSP"' PID && echo "signed by Apple"
```

Apple's file is at `/System/iOSSupport/System/Library/ExtensionKit/Extensions/MauiAUSP.appex/Contents/MacOS/MauiAUSP`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The current utterance stops. Zotero playback could hang because the app never receives the end event. ([reported](https://github.com/zotero/zotero/pull/6071))
- Apps and accessibility features would probably lose speech in the voices it provides. (inferred)

**Supported way to turn it off.** System Settings \> Accessibility \> Read & Speak has switches for Speak selection, Speak announcements, Speak item under the pointer and Speak typing feedback. Other apps can still use system voices.

## Why it gets busy

- On macOS 27.0.1, speech stopped mid-sentence can leave a stuck job holding its voice model in memory. One instance serving Zotero reached 28.7 GB. ([reported](https://github.com/zotero/zotero/pull/6071))
- The macOS 27 leak grows faster if an app often cancels speech and creates a new synthesizer for every utterance instead of reusing one. ([reported](https://github.com/zotero/zotero/pull/6071))
- Large voices use more memory: in one macOS 27 test, each interruption cost about 145 MB with Ava (Premium) and 15 MB with Samantha (compact). ([reported](https://github.com/zotero/zotero/pull/6071))

**Normal or not?** One macOS 27 test showed about 315 MB while speaking with Ava (Premium) and 565 MB with Zoe (Premium). Memory that climbs with each interruption and does not fall matches the reported leak.

## What you can do

- If memory grows while Zotero reads aloud on macOS 27, update Zotero. A workaround was merged into its code on October 27, 2026; check the release notes for the version that has it. **Risk:** Other apps can still trigger the leak. ([reported](https://github.com/zotero/zotero/pull/6073))
- Quit the app that was reading aloud. This probably ends its copy of the extension and frees the stuck memory. **Risk:** Speech stops, unsaved work in the app can be lost, and the leak can return. ([inferred](https://github.com/zotero/zotero/pull/6071))
- In the app that reads aloud, or in System Settings \> Accessibility \> Read & Speak, choose a compact voice. This may slow the leak. **Risk:** Less natural voice; may slow the leak but does not stop it. ([inferred](https://github.com/zotero/zotero/pull/6071))

## What it can reach

- **Entitlements:** 13. They show what it may do, not what it does.
- **Network:** None known. Its listed entitlements include the app sandbox but no network client entitlement, and Apple's documentation bars network access in public speech synthesizer extensions.

<details><summary>All entitlements</summary>

**Other:** `com.apple.accessibility.systemvoiceprovider`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.sirittsservice.modify-proxy-assets`, `com.apple.security.app-sandbox`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.ts.ipc-posix-shm`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Read Aloud: Work around macOS 27 speech synthesis memory leak (Pull Request \#6071)](https://github.com/zotero/zotero/pull/6071) (GitHub, 2026-10-13): Measurements per voice and a reproduction outside Zotero. The proposed fix was closed, not merged.

## Not known yet

- Result of removing it
- Its files on disk

## Discuss MauiAUSP

Seen it use too much CPU, or know what is missing here? [Open an issue about MauiAUSP](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MauiAUSP%3A%20&process=MauiAUSP) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MauiAUSP%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mauiausp.md)
