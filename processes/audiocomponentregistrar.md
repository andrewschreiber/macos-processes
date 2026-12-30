---
name: "AudioComponentRegistrar"
summary: "Keeps the system's list of installed audio components, such as Audio Unit plug-ins, for apps that ask."
summary_basis: reported
path: "/System/Library/Frameworks/AudioToolbox.framework/AudioComponentRegistrar"
kind: daemon and agent
launchd_labels: ["com.apple.audio.AudioComponentRegistrar","com.apple.audio.AudioComponentRegistrar"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AudioComponentRegistrar

Keeps the system's list of installed audio components, such as Audio Unit plug-ins, for apps that ask.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, root |
| Starts | On demand |
| Connected with | Audio Unit plug-ins, Logic Pro, Other apps that host Audio Units, Apps that record or play audio |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about AudioComponentRegistrar](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AudioComponentRegistrar%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AudioComponentRegistrar%3A%20&process=AudioComponentRegistrar) |

## What it does

Developers report that it adds valid plug-ins to an internal database, and that it starts on demand and exits on its own. macOS runs it both as an agent for the logged-in user and as a daemon for root, and even an app without plug-ins can wait on it through system audio calls.

**History.** A developer who tested several versions reported in 2020 that macOS 10.12 and earlier lack this process. Users reported that from macOS 10.13, new Audio Units needed a restart or new login to appear.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AudioComponentRegistrar"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/AudioToolbox.framework/AudioComponentRegistrar`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.3 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.13 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |
| Memory, login screen | 2 to 2.2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed only some of its launchd jobs, in a group of 140. The image, a VM without a display, booted, stayed up and passed our checks. We did not test removing it alone or in full.

- New Audio Unit plug-ins would probably not appear in audio apps. (inferred)
- Apps can stall when opening the microphone if it does not answer; one report describes a synchronous call with no timeout. ([reported](https://github.com/Akurganow/slovo/issues/319))
- One app lost its first sound because it gave up after about 2 seconds, before this process had answered. ([reported](https://github.com/evill33t/MacWin3/issues/1))

## Why it gets busy

- It rescans each time it comes back after exiting; one developer measured 1.1 to 2.8 seconds per scan. ([reported](https://github.com/pe-menezes/never-type/pull/35))
- A new plug-in appears in an Audio Unit Components folder. ([reported](https://moonbase.sh/articles/debugging-your-audio-unit-plugin-with-auval-aka-auvaltool/))
- A cold start that includes a scan for x86-64 audio components. One Mac with macOS 27.3.1 took about 5 to 6 seconds. ([reported](https://github.com/evill33t/MacWin3/issues/1))

**Normal or not?** Scans of a few seconds, with the process leaving and returning during the day, match what developers measured. In one report on macOS 27.0.1, a scan took almost 4 minutes and blocked an app's microphone start, with a long log gap between \\"Scanning for bundles\\" and \\"Finished scanning\\".

## What you can do

- If Audio Unit plug-in problems persist, log out and back in. **Risk:** Closes your open apps; save your work first. ([reported](https://moonbase.sh/articles/debugging-your-audio-unit-plugin-with-auval-aka-auvaltool/))
- If macOS does not find a new Audio Unit, try: killall -9 AudioComponentRegistrar. Some plug-in developers run it after installation. **Risk:** Does not always help: one user on macOS 10.15.6 still needed a restart. ([reported](https://forum.juce.com/t/installing-new-audio-units-requires-restart-in-high-sierra/26753?page=3))
- In an installer script, check with pgrep that the process exists before calling killall, and end with exit 0. **Risk:** Without the check, killall returns an error if the process is not running, and the installation can fail. ([reported](https://forum.juce.com/t/packages-post-script-audiocomponentregistrar/54127))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.audio.AudioComponentPrefs`, `com.apple.audio.AudioComponentRegistrar`.

## Files

- `/Library/Audio/Plug-Ins/Components/`: Audio Unit plug-ins for all users. It reads this folder; the plug-ins are not its own data. ([source](https://moonbase.sh/articles/debugging-your-audio-unit-plugin-with-auval-aka-auvaltool/))
- `~/Library/Audio/Plug-Ins/Components/`: Audio Unit plug-ins for one user, which it also reads. ([source](https://moonbase.sh/articles/debugging-your-audio-unit-plugin-with-auval-aka-auvaltool/))
- `~/Library/Caches/com.apple.audio.AudioComponentRegistrar`: Cache location named by one developer in a forum post. Not confirmed for current macOS. ([source](https://developer.apple.com/forums/thread/817552))
- `/Library/Caches/com.apple.audio.AudioComponentRegistrar`: System-wide cache location from the same post; not confirmed for current macOS. ([source](https://developer.apple.com/forums/thread/817552))

## launchd jobs

- `com.apple.audio.AudioComponentRegistrar` (agent): `/System/Library/LaunchAgents/com.apple.audio.AudioComponentRegistrar.plist`
- `com.apple.audio.AudioComponentRegistrar` (daemon): `/System/Library/LaunchDaemons/com.apple.audio.AudioComponentRegistrar.daemon.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [First sound is lost when macOS takes more than 2 seconds to open the audio output](https://github.com/evill33t/MacWin3/issues/1) (github.com, 2026-12-29): Timed logs of two cold starts, a reproduction, and a proposed longer app timeout.
2. [The recording glyph stays on while macOS blocks the start of the microphone](https://github.com/Akurganow/slovo/issues/319) (github.com, 2026-12-22): Log times and a stack sample show the almost 4-minute scan waiting on the file events service.
3. [Packages / post script & AudioComponentRegistrar](https://forum.juce.com/t/packages-post-script-audiocomponentregistrar/54127) (forum.juce.com, 2022-12-14): Explains why an installer script that kills the process can fail, with a safer command.
4. [Ask macOS for the audio components at launch](https://github.com/pe-menezes/never-type/pull/35) (github.com, 2026-12-22): For app developers: requests the component list at launch to avoid a later wait.
5. [\[macOS\]\[GPUP\] Remove access in sandbox to com.apple.audio.AudioComponentRegistrar](https://bugs.webkit.org/show_bug.cgi?id=231694) (bugs.webkit.org, 2021-10-13): WebKit developers work on removing the browser GPU process's sandbox access to this service.

## Not known yet

- A supported way to turn it off
- What it connects to

## Discuss AudioComponentRegistrar

Seen it use too much CPU, or know what is missing here? [Open an issue about AudioComponentRegistrar](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AudioComponentRegistrar%3A%20&process=AudioComponentRegistrar) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AudioComponentRegistrar%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/audiocomponentregistrar.md)
