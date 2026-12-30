---
name: "MacinTalkAUSP"
summary: "Probably the speech extension that supplies Apple's MacinTalk text-to-speech voices, such as Fred, to macOS."
summary_basis: inferred
path: "/System/iOSSupport/System/Library/ExtensionKit/Extensions/MacinTalkAUSP.appex/Contents/MacOS/MacinTalkAUSP"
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

# MacinTalkAUSP

Probably the speech extension that supplies Apple's MacinTalk text-to-speech voices, such as Fred, to macOS.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Read & Speak (Accessibility settings), VoiceOver, System voice, Apps that read text aloud |
| macOS versions | 13, 14, 15, 26, 27. In 13, 14, 15 at `/System/Library/PrivateFrameworks/MacinTalk.framework/Versions/A/PlugIns/MacinTalkAUSP.appex/Contents/MacOS/MacinTalkAUSP` |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about MacinTalkAUSP](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MacinTalkAUSP%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MacinTalkAUSP%3A%20&process=MacinTalkAUSP) |

## What it does

It links Apple's MacinTalk framework and carries an entitlement named for system voice providers; Apple documents such extensions as receiving text and a voice, then returning audio buffers. No Apple page found describes this process by name.

**History.** User crash reports from macOS 14.5 name the process. Wikipedia lists the much older voices Fred, Albert and Zarvox under MacinTalk 3 and says they are still in macOS.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.speech.MacinTalkFramework.MacinTalkAUSP"' PID && echo "signed by Apple"
```

Apple's file is at `/System/iOSSupport/System/Library/ExtensionKit/Extensions/MacinTalkAUSP.appex/Contents/MacOS/MacinTalkAUSP`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- MacinTalk voices would probably be missing or silent in apps and accessibility features. Other extensions' voices should not depend on it. (inferred)

## Why it gets busy

- Probably when an app or accessibility feature speaks text with a MacinTalk voice. (inferred)
- Probably when the system or an app loads the voice list, as Apple says the system scans speech extensions for voices. ([inferred](https://developer.apple.com/documentation/avfaudio/avspeechsynthesisprovideraudiounit.md))

## What you can do

- For repeated MacinTalkAUSP, MauiAUSP and axassetsd crash reports after upgrading to macOS 14.5, a user advised deleting ~/Library/Preferences/com.apple.SpeakSelection.plist. Move it to another folder so you can put it back. **Risk:** Probably loses saved Speak Selection preferences. Reported by one user on macOS 14.5; no Apple confirmation found. ([reported](https://mastodon.social/@davewoodx/112571421141601149))

## What it can reach

- **Entitlements:** 13. They show what it may do, not what it does.
- **Network:** Probably none. Apple says speech synthesizer extensions are not allowed network access, and this sandboxed process lists no network entitlement.

<details><summary>All entitlements</summary>

**Other:** `com.apple.accessibility.systemvoiceprovider`, `com.apple.coreaudio.allow-opus-codec`, `com.apple.private.assets.accessible-asset-types`, `com.apple.security.app-sandbox`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.ts.ipc-posix-shm`

</details>

## Files

- `~/Library/Preferences/com.apple.SpeakSelection.plist`: Probably Speak Selection preferences, judging by the name. A user reported that deleting it stopped speech extension crashes. ([source](https://mastodon.social/@davewoodx/112571421141601149))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [TextToSpeech crashing Safari?](https://web.archive.org/web/20261116234113/https://discussions.apple.com/thread/255655882) (Apple Community, archived copy): Browser crashes on macOS 14.5, with a crash report pointing to loading the voice list.
2. [Dave Wood: PSA: If your Mac is constantly crashing](https://mastodon.social/@davewoodx/112571421141601149) (mastodon.social): Ties the crashes to one preference file after the macOS 14.5 upgrade.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem

## Discuss MacinTalkAUSP

Seen it use too much CPU, or know what is missing here? [Open an issue about MacinTalkAUSP](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MacinTalkAUSP%3A%20&process=MacinTalkAUSP) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MacinTalkAUSP%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/macintalkausp.md)
