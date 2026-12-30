---
name: "gamecontrolleragentd"
summary: "Probably the per-user helper of Apple's Game Controller system, appearing to work for the main service, gamecontrollerd."
summary_basis: inferred
path: "/usr/libexec/gamecontrolleragentd"
kind: agent
launchd_labels: ["com.apple.GameController.gamecontrolleragentd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# gamecontrolleragentd

Probably the per-user helper of Apple's Game Controller system, appearing to work for the main service, gamecontrollerd.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Game controllers |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about gamecontrolleragentd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22gamecontrolleragentd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=gamecontrolleragentd%3A%20&process=gamecontrolleragentd) |

## What it does

This launchd agent may look up com.apple.GameController.gamecontrollerd.agent, which suggests that it talks to gamecontrollerd. An entitlement database lists a private privacy permission for the Desktop folder in macOS 18, but no source found explains its use.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.GameController.gamecontrolleragentd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/gamecontrolleragentd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.9 MB |
| CPU time, idle desktop | 0.08 s in 30 minutes, 0.2 s in the first hour after startup |
| Wakeups, idle desktop | 370 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyDesktopFolder`.
- **Entitlements:** 5, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.GameController.gamecontrolleragentd`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.gamepolicyd.tool.privileged.xpc`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.GameController.gamecontrolleragentd` (agent): `/System/Library/LaunchAgents/com.apple.GameController.gamecontrolleragentd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [J's Entitlement DataBase](https://newosxbook.com/ent.php?osVer=MacOS18&exec=%252Fusr%252Flibexec%252Fgamecontrolleragentd) (newosxbook.com): Lists the entitlement values, including the Desktop folder permission and the gamecontrollerd service it may look up.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss gamecontrolleragentd

Seen it use too much CPU, or know what is missing here? [Open an issue about gamecontrolleragentd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=gamecontrolleragentd%3A%20&process=gamecontrolleragentd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22gamecontrolleragentd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/gamecontrolleragentd.md)
