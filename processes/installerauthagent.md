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

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/installerauthagent)

## Is installerauthagent a virus?

The genuine installerauthagent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.installerauthagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IASUtilities.framework/Versions/A/Resources/installerauthagent`.

## Can I disable installerauthagent?

- A macOS installation that needs a user's credentials probably cannot collect them this way. (inferred)

## What does installerauthagent do?

launchd manages it, and other processes can reach it through the Mach service com.apple.installerauthagent. It sits inside Apple's private IASUtilities framework, and its man page says it has no configuration options and that users should not run it manually.

**Starts.** On demand.

**Connected with.** macOS installation.

**History.** Its man page is dated May 5, 2017, and also appears in a macOS Mojave collection. No source found says which release added it.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.installerauthagent`.

## launchd jobs

- `com.apple.installerauthagent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.installerauthagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about installerauthagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=installerauthagent%3A%20&process=installerauthagent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22installerauthagent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
