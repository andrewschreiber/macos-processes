---
name: "FolderActionsDispatcher"
summary: "Starts the attached script or Automator workflow when a watched folder changes, and controls access to Folder Actions settings."
summary_basis: documented
path: "/System/Library/CoreServices/FolderActionsDispatcher.app/Contents/MacOS/FolderActionsDispatcher"
kind: agent
launchd_labels: ["com.apple.FolderActionsDispatcher"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# FolderActionsDispatcher

Starts the attached script or Automator workflow when a watched folder changes, and controls access to Folder Actions settings.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Kept running by launchd |
| Connected with | Folder Actions, Folder Actions Setup, Automator Folder Action workflows, AppleScript folder action scripts, Finder folder contextual menu |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about FolderActionsDispatcher](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FolderActionsDispatcher%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FolderActionsDispatcher%3A%20&process=FolderActionsDispatcher) |

## What it does

This per-user launchd agent starts at load and is kept alive, so it can be present even if you never set up a Folder Action. Actions can respond to items being added or removed, or a folder window opening or closing; in a 2019 test, the script ran in osascript under com.apple.foundation.UserScriptService, not as a direct child, and Apple's man page lists no configuration options and says users should not run the process manually.

**History.** A user reported it on OS X Yosemite in January 2015. Since macOS Mojave (10.14), Folder Actions Setup has needed direct user approval for access.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.FolderActionsDispatcher"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/FolderActionsDispatcher.app/Contents/MacOS/FolderActionsDispatcher`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Attached scripts probably do not start automatically. ([inferred](https://unix.com/man-page/mojave/8/folderactionsdispatcher/))
- Folder Actions settings may not be readable or changeable. ([inferred](https://unix.com/man-page/mojave/8/folderactionsdispatcher/))

**Supported way to turn it off.** Control-click a folder in Finder, open Folder Actions Setup, then clear Enable Folder Actions to turn off the feature. No source found says whether the process then exits.

## Why it gets busy

- An app attached folder actions to the Trash. One Yosemite user saw memory grow to 20 GB and blamed Salesforce Files. The cause was not confirmed. ([reported](https://trailhead.salesforce.com/trailblazer-community/feed/0D53000001lXqAZCA0))
- Processed files stay in the watched folder. Apple's older AppleScript guide says emptying it avoids repeated work and is more efficient. ([documented](https://developer.apple.com/library/prerelease/content/documentation/AppleScript/Conceptual/AppleScriptLangGuide/reference/ASLR_folder_actions.html))

## What you can do

- In Folder Actions Setup, turn off or remove folders or scripts you did not add. **Risk:** Stops automation tied to that folder; an app that added the entry may lose a feature. ([documented](https://developer.apple.com/library/mac/documentation/LanguagesUtilities/Conceptual/MacAutomationScriptingGuide/WatchFolders.html))
- If an action does not run, check in Folder Actions Setup that Enable Folder Actions, the folder and its script are all checked. **Risk:** The main switch can also activate other attached scripts; review the list first. ([documented](https://developer.apple.com/library/mac/documentation/LanguagesUtilities/Conceptual/MacAutomationScriptingGuide/WatchFolders.html))
- If an action fails on a protected folder or app, check FolderActionsDispatcher in System Settings \> Privacy & Security, under Files & Folders and Automation. **Risk:** Other Folder Actions may be able to use the permission too. ([reported](https://developer.apple.com/forums/thread/781430), not rechecked)
- If actions still do not run, log out and back in to restart the process. **Risk:** Closes open apps; save your work first. ([reported](https://softron.zendesk.com/hc/en-us/articles/22767525856284-HOW-TO-Use-folder-actions-to-automatically-perform-action-when-a-file-is-added-to-a-folder))

## What it can reach

- **Entitlements:** 2, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.FolderActionsDispatcher.XPCService`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow-prompting`

**Other:** `com.apple.application-identifier`

</details>

## Files

- `~/Library/Preferences/com.apple.FolderActionsDispatcher.plist`: Stores watched folders and attached scripts as nested, base64-encoded binary plists, as seen in 2019. ([source](https://specterops.io/blog/2019/04/08/folder-actions-for-persistence-on-macos/))
- `~/Library/Scripts/Folder Action Scripts/`: Compiled scripts for the current user. ([source](https://developer.apple.com/library/mac/documentation/LanguagesUtilities/Conceptual/MacAutomationScriptingGuide/WatchFolders.html))
- `/Library/Scripts/Folder Action Scripts/`: Compiled scripts for all users. ([source](https://developer.apple.com/library/mac/documentation/LanguagesUtilities/Conceptual/MacAutomationScriptingGuide/WatchFolders.html))
- `~/Library/Workflows/Applications/Folder Actions/`: Workflows saved from Automator. ([source](https://www.macosxautomation.com/automator/folder-action/))

## launchd jobs

- `com.apple.FolderActionsDispatcher` (agent): `/System/Library/LaunchAgents/com.apple.FolderActionsDispatcher.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Folder Actions for Persistence on macOS](https://specterops.io/blog/2019/04/08/folder-actions-for-persistence-on-macos/) (SpecterOps, 2019-04-08): Shows defenders the process tree, settings file and permission prompts seen in Folder Actions abuse.
2. [Deploying folder actions via Casper](https://community.jamf.com/general-discussions-2/deploying-folder-actions-via-casper-15191) (Jamf Nation, 2016-06-02): For admins: an accepted System Events script for attaching Folder Actions across managed Macs.
3. [Salesforce Files and Folder Actions Dispatcher memory use](https://trailhead.salesforce.com/trailblazer-community/feed/0D53000001lXqAZCA0) (Salesforce Trailblazer Community, 2015-01-08): First-hand report of the runaway memory linked to the Trash.
4. [Automator: Folder Action](https://www.macosxautomation.com/automator/folder-action/) (macosxautomation.com): Walks through building a workflow and explains the one-time approval prompt.
5. [Mac Automation Scripting Guide: Watching Folders](https://developer.apple.com/library/mac/documentation/LanguagesUtilities/Conceptual/MacAutomationScriptingGuide/WatchFolders.html) (Apple Developer Documentation Archive): Apple's archived guide to writing, attaching and removing scripts.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to

## Discuss FolderActionsDispatcher

Seen it use too much CPU, or know what is missing here? [Open an issue about FolderActionsDispatcher](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FolderActionsDispatcher%3A%20&process=FolderActionsDispatcher) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FolderActionsDispatcher%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/folderactionsdispatcher.md)
