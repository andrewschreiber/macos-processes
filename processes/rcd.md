---
name: "rcd"
summary: "Routes media key presses, such as Play and Pause, and remote controller commands to the right app."
summary_basis: documented
path: "/System/Library/CoreServices/rcd.app/Contents/MacOS/rcd"
kind: agent
launchd_labels: ["com.apple.rcd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# rcd

Routes media key presses, such as Play and Pause, and remote controller commands to the right app.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Media keys on the keyboard, Remote controller playback commands, Music app opening when you press Play |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about rcd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22rcd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=rcd%3A%20&process=rcd) |

## What it does

Its launchd job is an agent that runs as the logged-in user. It also has an entitlement to invoke Siri, which the man page does not explain.

**History.** The man page is dated December 2009. A GitHub gist commenter reports that rcd launched iTunes through AppleScript up to macOS 10.12 Sierra, and that Apple rewrote it in 10.13 High Sierra.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.rcd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/rcd.app/Contents/MacOS/rcd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Unloading the com.apple.rcd agent reportedly stops media keys entirely, not only the opening of Music. ([reported](https://github.com/nift4/AntiMusic))
- The keyboard can no longer control media. ([reported](https://lowtechguys.com/musicdecoy))

## Why it gets busy

- A media key or remote controller command arrives, which launches rcd according to its man page. (documented)

## What you can do

- If Play keeps opening Music, a decoy app such as Music Decoy can prevent it. It uses Music's bundle identifier, so the system thinks Music is already running. **Risk:** Third-party software that must stay running. Its page names no macOS versions, so test it on yours. ([reported](https://lowtechguys.com/musicdecoy))
- If the top-row keys do not control media, check whether System Settings \> Keyboard \> Keyboard Shortcuts \> Function Keys sets F1, F2, etc. as standard function keys. **Risk:** With the option off, standard function keys require holding Fn or Globe. ([documented](https://support.apple.com/en-us/102439))

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events.
- **Entitlements:** 4, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.rcd`, `com.apple.rcd.media.key.events`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.AuthorizationServices`, `com.apple.private.siri.invoke`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.rcd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.rcd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [AntiMusic](https://github.com/nift4/AntiMusic) (github.com): Open source alternative, tested on macOS 14.1, that notes what unloading rcd breaks.
2. [Patch installer for OS X rcd daemon](https://gist.github.com/mislav/4030afba9577443d4ad6) (gist.github.com): Comments cover the history. The patch modifies a system file and reportedly stopped working in High Sierra.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss rcd

Seen it use too much CPU, or know what is missing here? [Open an issue about rcd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=rcd%3A%20&process=rcd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22rcd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/rcd.md)
