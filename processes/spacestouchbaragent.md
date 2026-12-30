---
name: "SpacesTouchBarAgent"
summary: "Probably shows your desktop spaces in a MacBook Pro's Touch Bar when it is set to show Spaces."
summary_basis: inferred
path: "/System/Library/CoreServices/SpacesTouchBarAgent.app/Contents/MacOS/SpacesTouchBarAgent"
kind: agent
launchd_labels: ["com.apple.SpacesTouchBarAgent.app"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SpacesTouchBarAgent

Probably shows your desktop spaces in a MacBook Pro's Touch Bar when it is set to show Spaces.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Touch Bar, Spaces, Mission Control |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about SpacesTouchBarAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SpacesTouchBarAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SpacesTouchBarAgent%3A%20&process=SpacesTouchBarAgent) |

## What it does

This launchd agent runs as the logged-in user and offers the Mach service com.apple.SpacesTouchBarService. Its two private entitlements, for the Dock's spaces and the spaces part of the Touch Bar server, suggest that it passes information about spaces between the two, but no Apple page describing the process was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.SpacesTouchBarAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/SpacesTouchBarAgent.app/Contents/MacOS/SpacesTouchBarAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Touch Bar's Spaces view would probably not appear or respond. (inferred)

**Supported way to turn it off.** On a Mac with a Touch Bar: System Settings \> Keyboard \> Touch Bar Settings \> Touch Bar shows. Choose an option other than Spaces. Whether this also stops the process is not confirmed.

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.SpacesTouchBarService`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.dock.spaces`, `com.apple.private.touchbarserver.spaces`

</details>

## launchd jobs

- `com.apple.SpacesTouchBarAgent.app` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.SpacesTouchBarAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss SpacesTouchBarAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about SpacesTouchBarAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SpacesTouchBarAgent%3A%20&process=SpacesTouchBarAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SpacesTouchBarAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/spacestouchbaragent.md)
