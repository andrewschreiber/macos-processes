---
name: "ThermalTrap"
summary: "Warns the user when the Mac's temperature exceeds usable limits."
summary_basis: documented
path: "/System/Library/CoreServices/ThermalTrap.app/Contents/MacOS/ThermalTrap"
kind: agent
launchd_labels: ["com.apple.thermaltrap"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ThermalTrap

Warns the user when the Mac's temperature exceeds usable limits.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/thermaltrap)

## Normal or not?

The launchd job is set to keep the process alive, so seeing it in Activity Monitor at any time is expected.

## What you can do

- Use a Mac laptop on a stable, well-ventilated surface, in air between 50 and 95 degrees F (10 and 35 degrees C). **Risk:** None known; addresses the heat, not the process. ([support.apple.com](https://support.apple.com/102336), documented)
- If a Mac laptop gets warm without demanding work, check CPU activity in Activity Monitor to find the app causing the load. **Risk:** Looking is harmless; quitting an app can lose unsaved work. ([support.apple.com](https://support.apple.com/102336), documented)

## Is ThermalTrap a virus?

The genuine ThermalTrap is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ThermalTrap"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ThermalTrap.app/Contents/MacOS/ThermalTrap`.

## Can I disable ThermalTrap?

- The user would probably not see its thermal warnings. (inferred)

## What does ThermalTrap do?

Apple's man page calls it a system application for presenting thermal warnings. It has no options, and Apple says users should not run it manually. launchd keeps it running as an agent for the logged-in user, so its presence alone does not mean the Mac is hot. Its entitlements cover system notifications and access to systemstats analysis.

**Starts.** Restarted under conditions.

**Connected with.** High temperature warnings.

**History.** The man page in macOS 27.3 is dated November 10, 2016, but a MacRumors forum reply reports the app in a fresh install of OS X 10.10.5.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.private.notificationcenter-system`
- `com.apple.private.systemstats.analysis-client`

</details>

## launchd jobs

- `com.apple.thermaltrap` (agent): `/System/Library/LaunchAgents/com.apple.thermaltrap.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ThermalTrap](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ThermalTrap%3A%20&process=ThermalTrap) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ThermalTrap%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
