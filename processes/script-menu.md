---
name: "Script Menu"
summary: "Shows the menu bar's Script menu, which runs AppleScripts, shell scripts and Automator workflows from your Scripts folders."
summary_basis: documented
path: "/System/Library/CoreServices/Script Menu.app/Contents/MacOS/Script Menu"
kind: agent
launchd_labels: ["com.apple.ScriptMenuApp"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Script Menu

Shows the menu bar's Script menu, which runs AppleScripts, shell scripts and Automator workflows from your Scripts folders.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Kept running by launchd |
| Connected with | Script menu in the menu bar, Script Editor, AppleScript, Automator workflows |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about Script Menu](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Script%20Menu%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Script%20Menu%3A%20&process=Script%20Menu) |

## What it does

It runs as the logged-in user; launchd starts it when its job loads and keeps it alive. Its man page says the app has no configuration options of its own; the switches are in Script Editor.

**History.** The man page is dated May 9, 2018, and a November 2018 mailing list post mentions Script Menu.app in CoreServices. In a 2015 report about OS X Mavericks, a script menu hang showed up in SystemUIServer.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ScriptMenuApp"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Script Menu.app/Contents/MacOS/Script Menu`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- You cannot start scripts from the menu bar. (inferred)

**Supported way to turn it off.** Script Editor \> Settings \> General \> Show Script menu in menu bar

## Why it gets busy

- Aliases to network volumes in the Scripts folder. On OS X Mavericks, one user saw the menu hang, in SystemUIServer, while an AFP server was connected. ([reported](https://macscripter.net/t/applescript-drop-down-menu-hangs-when-connected-via-afp/68426))

**Normal or not?** Apple's older scripting guide says the menu is off by default, so if you see it, someone or something turned it on. A menu bar progress indicator is normal while a compiled script runs.

## What you can do

- If the menu is missing, select "Show Script menu in menu bar" in Script Editor \> Settings \> General. **Risk:** Low; only adds the menu. ([documented](https://support.apple.com/guide/script-editor/scpedt27975/mac))
- If the menu hangs while a file server is connected, move server aliases out of the Scripts folder in your Library folder. **Risk:** Those shortcuts no longer appear in the menu. The files on the server are not changed. The report is from OS X Mavericks. ([reported](https://macscripter.net/t/applescript-drop-down-menu-hangs-when-connected-via-afp/68426))
- If the icon comes and goes, the menu bar may be too full; move the icon to the right or remove some items. On macOS Catalina, one user moved the icon, used a larger display, and saw it stay. **Risk:** Low. You lose quick access to any items you remove. ([reported](https://www.macscripter.net/viewtopic.php?pid=204720))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceAppleEvents`.
- **Entitlements:** 3, among them private user data (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.allow-prompting`

**Other:** `com.apple.application-identifier`

</details>

## Files

- `~/Library/Scripts/`: Your own scripts. ([source](https://developer.apple.com/library/mac/documentation/LanguagesUtilities/Conceptual/MacAutomationScriptingGuide/UsetheSystem-WideScriptMenu.html))
- `/Library/Scripts/`: Scripts for all users, shown when "Show Computer scripts" is selected. ([source](https://developer.apple.com/library/mac/documentation/LanguagesUtilities/Conceptual/MacAutomationScriptingGuide/UsetheSystem-WideScriptMenu.html))
- `~/Library/Scripts/Applications/`: One subfolder per app, shown only when that app is in front. ([source](https://developer.apple.com/library/mac/documentation/LanguagesUtilities/Conceptual/MacAutomationScriptingGuide/UsetheSystem-WideScriptMenu.html))

## launchd jobs

- `com.apple.ScriptMenuApp` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.ScriptMenuApp.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Enable Script menu by AppleScript in Catalina](https://developer.apple.com/forums/thread/125448) (Apple Developer Forums, 2019-11): For admins: the old AppleScript Utility way to enable the menu times out on Catalina.
2. [AppleScript Drop-down Menu Hangs when Connected via AFP](https://macscripter.net/t/applescript-drop-down-menu-hangs-when-connected-via-afp/68426) (MacScripter, 2015-01-08): Traces a menu hang to server aliases in the Scripts folder.
3. [Missing Script Icon](https://www.macscripter.net/viewtopic.php?pid=204720) (MacScripter, 2020-12-02): Covers an intermittent icon on Catalina and what helped the poster.
4. [Using the Systemwide Script Menu](https://developer.apple.com/library/mac/documentation/LanguagesUtilities/Conceptual/MacAutomationScriptingGuide/UsetheSystem-WideScriptMenu.html) (Apple Developer Documentation Archive, 2016-06-13): Explains per-app script folders and the menu's Shift and Option key shortcuts.
5. [Access scripts using the Script menu](https://support.apple.com/guide/script-editor/scpedt27975/mac) (Apple Support): Apple's current steps to turn on the menu and add scripts.

## Not known yet

- Result of removing it
- What it connects to

## Discuss Script Menu

Seen it use too much CPU, or know what is missing here? [Open an issue about Script Menu](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Script%20Menu%3A%20&process=Script%20Menu) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Script%20Menu%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/script-menu.md)
