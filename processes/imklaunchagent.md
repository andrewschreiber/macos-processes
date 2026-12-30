---
name: "imklaunchagent"
summary: "Starts the input method you select, and blocks one that repeatedly quits unexpectedly within a short time."
summary_basis: documented
path: "/System/Library/Frameworks/InputMethodKit.framework/Resources/imklaunchagent"
kind: agent
launchd_labels: ["com.apple.imklaunchagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# imklaunchagent

Starts the input method you select, and blocks one that repeatedly quits unexpectedly within a short time.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Kept running by launchd |
| Connected with | Input Sources in Keyboard settings, Input menu in the menu bar, Third-party input methods |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about imklaunchagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22imklaunchagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=imklaunchagent%3A%20&process=imklaunchagent) |

## What it does

Part of InputMethodKit, the macOS framework for input methods. Its man page says that it is invoked automatically, is not meant to be started another way, and must not be terminated.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.imklaunchagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/InputMethodKit.framework/Resources/imklaunchagent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |
| Memory, login screen | 3.5 to 3.7 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Input methods that you select would probably not start. (inferred)

## Why it gets busy

**Normal or not?** launchd keeps this agent alive in every login session. The Apple copy is inside /System/Library/Frameworks/InputMethodKit.framework, with the signing identifier com.apple.imklaunchagent.

## What you can do

- If an input method is grayed out after repeated crashes, log out and back in. An input method developer reports that reinstalling or updating it did not clear the block. **Risk:** Logging out closes your apps, so save first. The block can return if the crashes continue. ([reported](https://github.com/metasequoiaime/msime/pull/11231))
- Removing a failing third-party input method may help: System Settings \> Keyboard \> Text Input \> Edit. **Risk:** That input method is unavailable until you add it again. ([inferred](https://support.apple.com/guide/mac-help/change-input-sources-settings-mchl84525d76/mac))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.inputmethodkit.getxpcendpoint`, `com.apple.inputmethodkit.launchagent`, `com.apple.inputmethodkit.launcher`, `com.apple.inputmethodkit.setxpcendpoint`.

## launchd jobs

- `com.apple.imklaunchagent` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.imklaunchagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [fix(macos): 输入法进程一律以 SIGKILL 收尾，避免被系统封禁后变灰](https://github.com/metasequoiaime/msime/pull/11231) (GitHub, 2026-11-10): Developer notes in Chinese on the crash limit: 11 deaths in 30 minutes, tested on macOS 27.2.
2. [\[macOS\] Korean IME composition breaks after long sessions; last Hangul syllable not committed until Enter/Space (IMKCFRunLoopWakeUpReliable mach port error)](https://github.com/sublimehq/sublime_text/issues/7049) (GitHub, 2026-12-18): Korean typing fault in Sublime Text. Restarting this agent did not help; the workaround force-quits it, against Apple's man page.
3. [fix(mac): stop spending the input-method restart budget on idle churn](https://github.com/chiakich/ChiaKey/pull/28) (GitHub, 2026-10-15): Another developer describes the restart limit and grayed-out input method, without naming this agent.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- What it connects to
- Its files on disk

## Discuss imklaunchagent

Seen it use too much CPU, or know what is missing here? [Open an issue about imklaunchagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=imklaunchagent%3A%20&process=imklaunchagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22imklaunchagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/imklaunchagent.md)
