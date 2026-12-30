---
name: "TextInputMenuAgent"
summary: "Owns the menu bar's Input menu, which switches keyboard layouts and input methods and opens Keyboard Viewer and Character Viewer."
summary_basis: reported
path: "/System/Library/CoreServices/TextInputMenuAgent.app/Contents/MacOS/TextInputMenuAgent"
kind: agent
launchd_labels: ["com.apple.TextInputMenuAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# TextInputMenuAgent

Owns the menu bar's Input menu, which switches keyboard layouts and input methods and opens Keyboard Viewer and Character Viewer.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Kept running by launchd |
| Connected with | Input menu in the menu bar, System Settings \> Keyboard \> Text Input, Input sources (keyboard layouts and input methods), Keyboard Viewer, Character Viewer |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about TextInputMenuAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TextInputMenuAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TextInputMenuAgent%3A%20&process=TextInputMenuAgent) |

## What it does

launchd starts this per-user agent at login and keeps it alive; it registers the Mach service com.apple.tsm.uiserver. Developers of menu bar tools report that it owns only the menu item, while the icon belongs to the selected input source, so some tools show a blank or generic icon.

**History.** User reports go back to macOS Catalina in October 2019; no source found says which version introduced it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.TextInputMenuAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/TextInputMenuAgent.app/Contents/MacOS/TextInputMenuAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 14 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.17 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Input menu and its shortcuts would probably be missing from the menu bar. (inferred)

**Supported way to turn it off.** System Settings \> Keyboard \> Text Input \> Edit \> "Show Input menu in menu bar" controls the menu. No source says that it stops the process.

## Why it gets busy

- On macOS Catalina 10.15.2, users reported that it stopped responding. Together with a process they wrote as "disnoted", it used about 90% of the CPU. No root cause was confirmed. ([reported](https://laowangblog.com/macos-catalina-textinputmenuagent-disnoted-high-cpu.html))
- In October 2019, a Catalina user linked runaway activity to enabled Chinese handwriting input; another saw it with handwriting installed but not active. ([reported](https://community.folivora.ai/t/bettertouchtool-freezing-up-macbook-pro-on-lockscreen/11354?page=2))

## What you can do

- If it runs away, remove the built-in Chinese Pinyin and handwriting input sources in Keyboard settings. One Catalina 10.15.2 user reported that the problem stopped after this and a switch to another input method. **Risk:** You cannot type with those input sources until you add them again. One user's report from 2020. ([reported](https://www.cnblogs.com/anliux/p/12359454.html))
- Quit TextInputMenuAgent and the other busy process in Activity Monitor when they are not responding. One Catalina user reported a return to normal within a minute. **Risk:** The same user reported that the problem came back. ([reported](https://laowangblog.com/macos-catalina-textinputmenuagent-disnoted-high-cpu.html))
- If the menu bar shows an old icon after an input method update, run: killall TextInputMenuAgent **Risk:** The Input menu may disappear briefly. This advice comes from one input method's release notes. ([reported](https://github.com/tett23/NablaSKK/releases/tag/v1.2.2))

## What it can reach

- **Entitlements:** 3, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.tsm.uiserver`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.universalaccess`

**Other:** `com.apple.private.admin.writeconfig.language-region`, `com.apple.private.menubar.allow`

</details>

## launchd jobs

- `com.apple.TextInputMenuAgent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.TextInputMenuAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [fix: 显示当前输入法的图标和名称 (Pull Request \#194)](https://github.com/teddychan/ice-2-macos/pull/194) (GitHub, 2026-11-24): Shows how a menu bar tool finds the real input source icon. Partly in Chinese.
2. [Show keyboard viewer](https://forum.keyboardmaestro.com/t/show-keyboard-viewer/32242) (Keyboard Maestro Discourse, 2023-06-08): Includes a script that uses this process to work with the Input menu, and explains its two menu bars.
3. [macOS Catalina 出现 TextInputMenuAgent 和 disnoted 未响应，占用 90% CPU，发烫、疯狂掉电问题](https://laowangblog.com/macos-catalina-textinputmenuagent-disnoted-high-cpu.html) (老王博客, 2019-12-14): A Chinese write-up of the Catalina CPU problem, updated after removing the second input source.
4. [BetterTouchTool freezing up MacBook Pro on lockscreen (page 2)](https://community.folivora.ai/t/bettertouchtool-freezing-up-macbook-pro-on-lockscreen/11354?page=2) (BetterTouchTool Community, 2019-10-19): Two Catalina users with Chinese handwriting enabled compare lock screen freezes and runaway processes with the BetterTouchTool developer.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss TextInputMenuAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about TextInputMenuAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TextInputMenuAgent%3A%20&process=TextInputMenuAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TextInputMenuAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/textinputmenuagent.md)
