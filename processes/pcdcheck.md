---
name: "pcdCheck"
summary: "Probably a small helper that checks parental control state for the logged-in user. Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/FamilyControls.framework/Resources/pcdCheck"
kind: agent
launchd_labels: ["com.apple.parentalcontrols.check"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# pcdCheck

Probably a small helper that checks parental control state for the logged-in user. Apple does not document it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | At login |
| Connected with | Parental controls |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26, 27) |
| Discuss | [GitHub issues about pcdCheck](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22pcdCheck%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=pcdCheck%3A%20&process=pcdCheck) |

## What it does

The launchd job com.apple.parentalcontrols.check starts it as an agent, not as root, when a user session loads. It sits inside and links to Apple's private FamilyControls framework, has no entitlements, offers no Mach services, and no source found says exactly what it checks.

**History.** A list of launchd jobs generated on macOS 10.15 Catalina already includes com.apple.parentalcontrols.check, but does not name pcdCheck.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.pcdCheck"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FamilyControls.framework/Resources/pcdCheck`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** none.

## launchd jobs

- `com.apple.parentalcontrols.check` (agent): `/System/Library/LaunchAgents/com.apple.parentalcontrols.check.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss pcdCheck

Seen it use too much CPU, or know what is missing here? [Open an issue about pcdCheck](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=pcdCheck%3A%20&process=pcdCheck) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22pcdCheck%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/pcdcheck.md)
