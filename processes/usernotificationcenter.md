---
name: "UserNotificationCenter"
summary: "Probably draws the simple alerts that background processes request, including privacy prompts such as an app asking for Desktop folder access."
summary_basis: inferred
path: "/System/Library/CoreServices/UserNotificationCenter.app/Contents/MacOS/UserNotificationCenter"
kind: agent
launchd_labels: ["com.apple.UserNotificationCenterAgent-LoginWindow","com.apple.UserNotificationCenterAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UserNotificationCenter

Probably draws the simple alerts that background processes request, including privacy prompts such as an app asking for Desktop folder access.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions, on demand |
| Connected with | Privacy permission prompts (Desktop folder, Photos, local network), App crash alerts ("quit unexpectedly"), Alerts shown by background processes |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about UserNotificationCenter](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UserNotificationCenter%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UserNotificationCenter%3A%20&process=UserNotificationCenter) |

## What it does

Apple's CFUserNotification interface lets processes without their own windows show a dialog with a message, text fields and up to three buttons. Unified log excerpts from macOS 27.2 show this process opening a Desktop folder access dialog, and the privacy daemon tccd then logging a CFUserNotification response. It has two launchd agents that offer the same Mach service. One has LoginWindow in its name and is kept alive. This is a different program from NotificationCenter, which has a similar name.

**History.** Dates back to at least 2007. In February 2007, CERT/CC described a flaw (CVE-2007-0023) that could give local users elevated privileges, fixed in Security Update 2007-002.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.UserNotificationCenter"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/UserNotificationCenter.app/Contents/MacOS/UserNotificationCenter`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Alerts and privacy prompts from background processes would probably not appear, so programs waiting for an answer could stall or be refused. (inferred)

## What you can do

- Read and answer the dialog first. In one macOS 27.2 report, command-line processes hung behind a Desktop folder prompt continued within a second of the click. **Risk:** A real privacy decision: Allow gives the named program access, and Don't Allow blocks it. ([reported](https://github.com/anthropics/claude-code/issues/107839))
- If a permission dialog's buttons do nothing, run: killall UserNotificationCenter. Two users on macOS 12.4 report using this or pkill. **Risk:** The app may not get access. One user had to repeat the command four times, then turn on permissions by hand in Security & Privacy. ([reported](https://github.com/waydabber/BetterDisplay/discussions/672))
- If an app does not ask again after its stuck prompt was cleared, run tccutil reset with the service name and the app's bundle ID, as one developer did for Photos. **Risk:** Resets the app's saved entry for that service, so it must ask again. ([reported](https://github.com/TheIdeaPlace/MyPhotoLibraryDescribed/pull/189))

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.UNCUserNotificationAgent`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.UserNotificationCenterAgent`, `com.apple.private.SkyLight.secureCursor`

</details>

## launchd jobs

- `com.apple.UserNotificationCenterAgent-LoginWindow` (agent), session: LoginWindow: `/System/Library/LaunchAgents/com.apple.UserNotificationCenterAgent-LoginWindow.plist`
- `com.apple.UserNotificationCenterAgent` (agent): `/System/Library/LaunchAgents/com.apple.UserNotificationCenterAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[BUG\] macOS: headless print-mode CLI requests Desktop access at startup; one unanswered prompt blocks every new Claude Code process](https://github.com/anthropics/claude-code/issues/107839) (GitHub, 2026-11-06): Log timeline on macOS 27.2 of a prompt, the tccd response and the processes that waited for it.
2. [VU\#315856: Apple UserNotificationCenter privilege escalation vulnerability](https://kb.cert.org/vuls/id/315856) (CERT/CC, 2007-02-19): Advisory for the 2007 flaw, of historical interest only.
3. [fix(cua-driver): refuse input to macOS security and consent prompts](https://github.com/trycua/cua/pull/7338) (GitHub, 2026-11-11): Shows which processes own system prompts on macOS 26, and that this one also shows crash alerts.
4. [Dummy mirroring: unable to click macOS notifications / cannot right-click-on-desktop ability when running installers](https://github.com/waydabber/BetterDisplay/discussions/672) (GitHub, 2022-06-01): Two macOS 12.4 users describe dead permission dialogs and killing this process, with tccd log lines.
5. [Mac: the Photos question is asked once per launch, so a second one can't get stuck on screen](https://github.com/TheIdeaPlace/MyPhotoLibraryDescribed/pull/189) (GitHub, 2026-10-14): A developer describes a stuck Photos prompt, two possible causes, and how restarting this process cleared it.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss UserNotificationCenter

Seen it use too much CPU, or know what is missing here? [Open an issue about UserNotificationCenter](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UserNotificationCenter%3A%20&process=UserNotificationCenter) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UserNotificationCenter%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/usernotificationcenter.md)
