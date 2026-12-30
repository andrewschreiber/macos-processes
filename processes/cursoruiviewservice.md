---
name: "CursorUIViewService"
summary: "Reported to draw indicators at the text cursor, such as Caps Lock and input language. Not part of the Cursor code editor."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/TextInputUIMacHelper.framework/Versions/A/XPCServices/CursorUIViewService.xpc/Contents/MacOS/CursorUIViewService"
kind: XPC service
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CursorUIViewService

Reported to draw indicators at the text cursor, such as Caps Lock and input language. Not part of the Cursor code editor.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Caps Lock indicator at the text cursor, Input source (keyboard language) indicator, Text cursor in text fields |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about CursorUIViewService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CursorUIViewService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CursorUIViewService%3A%20&process=CursorUIViewService) |

## What it does

It is an XPC service in Apple's private TextInputUIMacHelper framework, and a developer's log shows an app connecting to it and creating a remote view controller, so the indicator is drawn outside that app. No Apple page describing it was found; the description comes from users and developers.

**History.** The indicators arrived with macOS Sonoma (14). Users have reported hangs since then, and one developer still reproduced the problem on macOS Tahoe 26.5.1.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.TextInputUI.xpc.CursorUIViewService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/TextInputUIMacHelper.framework/Versions/A/XPCServices/CursorUIViewService.xpc/Contents/MacOS/CursorUIViewService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 10 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.1 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Caps Lock and input source indicators probably do not appear. (inferred)

## Why it gets busy

- Memory growth on Apple silicon. One developer blames XPC transactions that never finish, reproduced on three Macs with macOS Tahoe, and quotes an Apple engineer as aware of the issue, not confirming this cause. ([reported](https://cheerchen.me/en/posts/macos-cursoruiviewservice-hang-fix-and-why/))
- Automatic input source switching by a tool such as Keyboard Maestro. For one user on macOS 15.5, the hangs stopped after turning it off. ([reported](https://forum.keyboardmaestro.com/t/is-keyboard-maestro-related-to-macos-cursoruiviewservice-not-responding-problem/40955))

**Normal or not?** One developer saw about 30 MB of memory in normal use. The problem case was more than 500 MB, \\"Not Responding\\" in Activity Monitor, and a log line \\"why is this taking so long?\\" about once per second.

## What you can do

- Turn off automatic input source switching in tools such as Keyboard Maestro and see if the hangs stop. **Risk:** You must switch input sources yourself. Based on one user's report. ([reported](https://forum.keyboardmaestro.com/t/is-keyboard-maestro-related-to-macos-cursoruiviewservice-not-responding-problem/40955))
- Turn off the redesigned text cursor, then restart: sudo defaults write /Library/Preferences/FeatureFlags/Domain/UIKit.plist redesigned\_text\_cursor -dict-add Enabled -bool NO **Risk:** Unsupported by Apple. The Caps Lock indicator at the cursor goes away, and other indicators return to the older style. A future macOS version may ignore the flag. To undo, use YES and restart. ([reported](https://macmost.com/turning-off-the-caps-lock-and-other-text-cursor-indicators-on-your-mac.html))
- For short-term relief, save your work, then kill the hung process in Terminal: sudo kill -9 $(pgrep CursorUIView) **Risk:** One developer warns that killing an active instance can occasionally freeze the interface and force a reboot. The problem can return. ([reported](https://cheerchen.me/en/posts/macos-cursoruiviewservice-hang-fix-and-why/))

## What it can reach

- **Entitlements:** none.

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Does Every Apple Silicon MacBook Suffer from This Memory Leak? The Pitfalls of macOS CursorUIViewService](https://cheerchen.me/en/posts/macos-cursoruiviewservice-hang-fix-and-why/) (cheerchen.me, 2026-07-04): Gives log lines, a check command and a detailed leak theory, tested on Tahoe.
2. [macOS: an empty frosted panel of the system cursor accessory flashes under the caret once per launch](https://github.com/juev/lists/issues/307) (github.com, 2026-10-16): A developer's logs show how an app connects and which window appears.
3. [Is Keyboard Maestro related to macos cursoruiviewservice not responding problem?](https://forum.keyboardmaestro.com/t/is-keyboard-maestro-related-to-macos-cursoruiviewservice-not-responding-problem/40955) (forum.keyboardmaestro.com, 2025-06-16): Links the hangs to automatic input source switching, with a ten-day follow-up.
4. [Turning Off the Caps Lock and Other Text Cursor Indicators on Your Mac](https://macmost.com/turning-off-the-caps-lock-and-other-text-cursor-indicators-on-your-mac.html) (macmost.com, 2024-06-28): Explains the unsupported flag, its effects and how to undo it, but does not name the process.
5. [What is CursorUIViewService on Mac?](https://trybondi.app/blog/cursoruiviewservice-mac/) (trybondi.app, 2026-11-30): Reports 6.66 GB of memory on one Mac and separates the process from the Cursor editor.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss CursorUIViewService

Seen it use too much CPU, or know what is missing here? [Open an issue about CursorUIViewService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CursorUIViewService%3A%20&process=CursorUIViewService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CursorUIViewService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/cursoruiviewservice.md)
