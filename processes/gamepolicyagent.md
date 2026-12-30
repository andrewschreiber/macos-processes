---
name: "GamePolicyAgent"
summary: "Helps the system daemon gamepolicyd run Game Mode. It watches for running games, helps adjust system resources for them, and manages the related on-screen controls."
summary_basis: documented
path: "/usr/libexec/GamePolicyAgent"
kind: agent
launchd_labels: ["com.apple.GamePolicyAgent"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# GamePolicyAgent

Helps the system daemon gamepolicyd run Game Mode. It watches for running games, helps adjust system resources for them, and manages the related on-screen controls.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Game Mode, Game Overlay, Game menu in the menu bar, Game Mode notifications |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about GamePolicyAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22GamePolicyAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=GamePolicyAgent%3A%20&process=GamePolicyAgent) |

## What it does

launchd starts this per-user agent, and Apple's man page says users should not launch it manually. Developers' logs show it recording Game Mode changes and posting the enabled notification, and its entitlements let it monitor input device events.

**History.** First appeared in macOS 14.0, according to its man page, alongside Game Mode. Game Overlay became the place to switch Game Mode in macOS 26.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.GamePolicyAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/GamePolicyAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the Game Mode controls and notifications, and the help this agent gives gamepolicyd in tracking running games. (inferred)

**Supported way to turn it off.** On macOS 26 or later, with the game in full screen, press Command-Esc, click Settings, then click Game Mode. On macOS 14 and 15, use the Game menu in the menu bar. This turns off Game Mode for that game, not the process.

## Why it gets busy

- A full-screen game turns on Game Mode. ([documented](https://support.apple.com/en-us/105118))
- Mouse and keyboard input during a game with Game Mode on. One developer on macOS 27.2 saw its input event queue overflow, but CPU use was not reported. ([reported](https://github.com/AsherJN/recall/pull/84))

**Normal or not?** Log messages such as \\"Game mode is on, with 1 user game processes\\" are normal when a game enters or leaves Game Mode.

## What you can do

- If keyboard or mouse input stalls and then catches up, turn Game Mode off for that game and compare. One developer measured far fewer stalls on macOS 27.2 with it off. **Risk:** The game loses CPU and GPU priority and lower Bluetooth latency until you turn Game Mode on again. ([reported](https://github.com/AsherJN/recall/pull/84))
- If Game Mode turns on for a non-game app, bring it to the front and check the gamepolicyd log for "Found game". Its developer can correct the app category and set LSSupportsGameMode to false. **Risk:** None from reading the log; only the app's developer can make the correction. ([reported](https://github.com/seedds/nxnative/issues/4227))

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events, sending keyboard and mouse events.
- **Entitlements:** 10, among them private user data (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.GamePolicyAgent.daemon`, `com.apple.usernotifications.delegate.com.apple.GamePolicyNotifications`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Kernel and hardware:** `com.apple.private.hid.client.event-monitor`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.developer.game-center`, `com.apple.private.launchservices.canmodifypreferences`, `com.apple.private.menubar.allow`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.springboard.hardware-button-service.event-consumption`

</details>

## launchd jobs

- `com.apple.GamePolicyAgent` (agent): `/System/Library/LaunchAgents/com.apple.GamePolicyAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [gui/mac: Game Mode on the GUI makes other apps' audio crackle while it is frontmost](https://github.com/seedds/nxnative/issues/4227) (GitHub, 2026-12-19): Shows how an app's category can trigger Game Mode and disturb background audio.
2. [Help: turn off Game Mode when controls stop for a moment](https://github.com/AsherJN/recall/pull/84) (GitHub, 2026-11-26): Measures input stalls with Game Mode on and off, with this process's dropped event counts on macOS 27.2.
3. [What does Game Mode do?](https://eclecticlight.co/2023/10/17/what-does-game-mode-do/) (The Eclectic Light Company, 2023-10-17): Walks through the log as a game enters and leaves Game Mode, including this agent's messages.
4. [Use Game Mode](https://support.apple.com/en-us/105118) (Apple Support): Apple's Game Mode requirements and on/off steps for each macOS version.
5. [Gamely README](https://github.com/rocavence/Gamely-app/blob/main/README.en.md) (GitHub): Explains how a third-party app detects Game Mode from the unified log.

## Not known yet

- Result of removing it
- What it connects to
- Its files on disk

## Discuss GamePolicyAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about GamePolicyAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=GamePolicyAgent%3A%20&process=GamePolicyAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22GamePolicyAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/gamepolicyagent.md)
