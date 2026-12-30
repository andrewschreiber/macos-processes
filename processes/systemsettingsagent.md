---
name: "systemsettingsagent"
summary: "Probably a System Settings background helper that hosts settings extensions and supports search and App Intents for them."
summary_basis: inferred
path: "/System/Applications/System Settings.app/Contents/Resources/systemsettingsagent"
kind: agent
launchd_labels: ["com.apple.systemsettingsagent"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# systemsettingsagent

Probably a System Settings background helper that hosts settings extensions and supports search and App Intents for them.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | At login |
| Connected with | System Settings |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about systemsettingsagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22systemsettingsagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=systemsettingsagent%3A%20&process=systemsettingsagent) |

## What it does

Stored inside the System Settings app, it has a launchd job that runs as the logged-in user and starts at load, so it can run when System Settings is not open. Its entitlements include hosting settings and App Intents extensions and internal Spotlight access; no Apple description of its exact job was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.systemsettingsagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/System Settings.app/Contents/Resources/systemsettingsagent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- One M4 Mac mini user saw it above 50% CPU with stuttering, gone about 3 hours later with the Mac left on; the user guessed indexing. ([reported](https://www.clien.net/service/board/cm_mac/18885328))

## What you can do

- Leave the Mac on and check again after a few hours; the one reported case ended without another confirmed fix. **Risk:** No risk to data; the Mac may stay slow and the cause unknown. ([reported](https://www.clien.net/service/board/cm_mac/18885328))

## What it can reach

- **Entitlements:** 23. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.Settings.extension.host`, `com.apple.application-identifier`, `com.apple.frontboard.launchapplications`, `com.apple.generativeexperiences.availability.internal`, `com.apple.generativeexperiences.availabilityService`, `com.apple.linkd.registry`, `com.apple.linkd.transcript.privileged`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.usage_oracle`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.appintents.connection`, `com.apple.private.appintents.extension-host`, `com.apple.private.biometrickit.allow-default`, `com.apple.private.bmk.allow`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.linkd.observationStatusRegistry`, `com.apple.private.octagon`, `com.apple.runningboard.assertions.siri`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.process-state`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.systemsettingsagent` (agent): `/System/Library/LaunchAgents/com.apple.systemsettingsagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [M4 맥미니인데 systemsettingsagent 이 프로세스가 CPU를 많이 잡아 먹는데요..](https://www.clien.net/service/board/cm_mac/18885328) (Clien, 2024-12-29): Korean thread with one user's high CPU case, how it ended, and a long, unconfirmed list of fixes.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss systemsettingsagent

Seen it use too much CPU, or know what is missing here? [Open an issue about systemsettingsagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=systemsettingsagent%3A%20&process=systemsettingsagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22systemsettingsagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/systemsettingsagent.md)
