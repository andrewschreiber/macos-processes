---
name: "installerauthagent"
summary: "Built-in Apple agent that collects credentials for a macOS installation, running as the logged-in user."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/IASUtilities.framework/Versions/A/Resources/installerauthagent"
kind: agent
launchd_labels: ["com.apple.installerauthagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# installerauthagent

Built-in Apple agent that collects credentials for a macOS installation, running as the logged-in user.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | macOS installation |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about installerauthagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22installerauthagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=installerauthagent%3A%20&process=installerauthagent) |

## What it does

launchd manages it, and other processes can reach it through the Mach service com.apple.installerauthagent. It sits inside Apple's private IASUtilities framework, and its man page says it has no configuration options and that users should not run it manually.

**History.** Its man page is dated May 5, 2017, and also appears in a macOS Mojave collection. No source found says which release added it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.installerauthagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IASUtilities.framework/Versions/A/Resources/installerauthagent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- A macOS installation that needs a user's credentials probably cannot collect them this way. (inferred)

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.installerauthagent`.

## launchd jobs

- `com.apple.installerauthagent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.installerauthagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss installerauthagent

Seen it use too much CPU, or know what is missing here? [Open an issue about installerauthagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=installerauthagent%3A%20&process=installerauthagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22installerauthagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/installerauthagent.md)
