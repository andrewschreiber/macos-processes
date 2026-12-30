---
name: "TextInputSwitcher"
summary: "Switches between keyboard input sources, such as two languages or layouts, in the background for the logged-in user."
summary_basis: reported
path: "/System/Library/CoreServices/TextInputSwitcher.app/Contents/MacOS/TextInputSwitcher"
kind: agent
launchd_labels: ["com.apple.TextInputSwitcher"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# TextInputSwitcher

Switches between keyboard input sources, such as two languages or layouts, in the background for the logged-in user.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Input menu in the menu bar, Control-Space and Control-Option-Space shortcuts, Fn or Globe key set to Change Input Source, System Settings \> Keyboard \> Text Input |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about TextInputSwitcher](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TextInputSwitcher%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TextInputSwitcher%3A%20&process=TextInputSwitcher) |

## What it does

This Apple app in CoreServices is started by a per-user launchd agent, runs in the app sandbox, links the private TextInputMenuUI framework, and offers three Mach services, named for startup, running and stop. It also holds a private entitlement for dictation feedback, but no source found explains its use.

**History.** A November 2023 user comment says com.apple.TextInputSwitcher replaces com.apple.TISwitcher, deprecated in macOS 14 Sonoma. Users already reported problems with the switcher in macOS Catalina.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.TextInputSwitcher"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/TextInputSwitcher.app/Contents/MacOS/TextInputSwitcher`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably keyboard switching of input sources and the on-screen list. (inferred)

## What you can do

- If input switching stops working, force quit the text input switcher and the text input menu agent in Activity Monitor, which one macOS Catalina user said restored it. **Risk:** Input switching may fail until the processes restart. This is an old report of a workaround, not a cure for the crashes. ([reported](https://web.archive.org/web/20261118044506/https://discussions.apple.com/thread/250925400), not rechecked)
- If Control-Space does not reach VS Code, turn off "Select the previous input source" in the Input Sources keyboard shortcuts, then restart the Mac. **Risk:** Control-Space will probably stop switching input sources. One commenter said the fix failed for them. ([reported](https://dev.to/tonadev/resolving-intellisense-autosuggest-ctrl-space-issues-in-vs-code-on-macos-ventura-and-sonoma-58a4))

## What it can reach

- **Privacy:** Apple lets it use without asking you: sending keyboard and mouse events.
- **Entitlements:** 4, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.inputswitcher.running`, `com.apple.inputswitcher.startup`, `com.apple.inputswitcher.stop`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.DictationIM.feedback`, `com.apple.security.app-sandbox`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.TextInputSwitcher` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.TextInputSwitcher.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Fix the language switcher in hybrid dark mode](https://gist.github.com/SilverEzhik/cf562cd9bd18bd38d22863f9f1a859b7) (GitHub Gist, 2019-07-10): Shows a preference that changes the switcher's appearance, and has the 2023 identifier comment.
2. [Text Input Switcher Crash](https://web.archive.org/web/20261118044506/https://discussions.apple.com/thread/250925400) (Apple Community, archived copy): A Catalina user reports repeated crashes of the switcher and menu agent, with the force quit workaround.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss TextInputSwitcher

Seen it use too much CPU, or know what is missing here? [Open an issue about TextInputSwitcher](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TextInputSwitcher%3A%20&process=TextInputSwitcher) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TextInputSwitcher%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/textinputswitcher.md)
