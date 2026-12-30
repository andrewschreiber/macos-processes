---
name: "AMPSystemPlayerAgent"
summary: "Per-user agent that manages the MediaPlayer system player, which Apple describes as how other apps play music by controlling Music."
summary_basis: documented
path: "/System/Library/Frameworks/iTunesLibrary.framework/Versions/A/Support/AMPSystemPlayerAgent"
kind: agent
launchd_labels: ["com.apple.AMPSystemPlayerAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AMPSystemPlayerAgent

Per-user agent that manages the MediaPlayer system player, which Apple describes as how other apps play music by controlling Music.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Music app, Mac Catalyst apps that control playback in the Music app |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about AMPSystemPlayerAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AMPSystemPlayerAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AMPSystemPlayerAgent%3A%20&process=AMPSystemPlayerAgent) |

## What it does

launchd runs it with two Mach services: com.apple.amp.SystemPlayer and com.apple.Music.MPMusicPlayerControllerInternal. Apple lists the system music player for Mac Catalyst apps, sharing the Music app's playback state, repeat mode and shuffle mode; the agent is sandboxed, with read-only access to the Music folder.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AMPSystemPlayerAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/iTunesLibrary.framework/Versions/A/Support/AMPSystemPlayerAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps that use the system music player would probably lose control of the Music app. ([inferred](https://developer.apple.com/documentation/mediaplayer/mpmusicplayercontroller.md))

## Why it gets busy

- Probably when an app reads or controls Music playback through the system music player. ([inferred](https://developer.apple.com/documentation/mediaplayer/mpmusicplayercontroller.md))

## What it can reach

- **Privacy:** Apple lets it use without asking you: media library.
- **Entitlements:** 6, among them private user data (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.Music.MPMusicPlayerControllerInternal`, `com.apple.amp.SystemPlayer`.
- **Network:** Its entitlements allow outgoing connections, but no source found says which servers it contacts or why.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Network and iCloud:** `com.apple.private.network.system-token-fetch`, `com.apple.security.network.client`

**Other:** `com.apple.application-identifier`, `com.apple.security.app-sandbox`, `com.apple.security.assets.music.read-only`

</details>

## launchd jobs

- `com.apple.AMPSystemPlayerAgent` (agent): `/System/Library/LaunchAgents/com.apple.AMPSystemPlayerAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss AMPSystemPlayerAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about AMPSystemPlayerAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AMPSystemPlayerAgent%3A%20&process=AMPSystemPlayerAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AMPSystemPlayerAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ampsystemplayeragent.md)
