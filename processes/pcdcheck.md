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

macOS 13 to 27 · Seen in a VM, not yet on a Mac · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/pcdcheck)

## Is pcdCheck a virus?

The genuine pcdCheck is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.pcdCheck"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FamilyControls.framework/Resources/pcdCheck`.

## What does pcdCheck do?

The launchd job com.apple.parentalcontrols.check starts it as an agent, not as root, when a user session loads. It sits inside and links to Apple's private FamilyControls framework, has no entitlements, offers no Mach services, and no source found says exactly what it checks.

**Starts.** At login.

**Connected with.** Parental controls.

**History.** A list of launchd jobs generated on macOS 10.15 Catalina already includes com.apple.parentalcontrols.check, but does not name pcdCheck.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 26, 27)

## What it can reach

- **Entitlements:** none.

## launchd jobs

- `com.apple.parentalcontrols.check` (agent): `/System/Library/LaunchAgents/com.apple.parentalcontrols.check.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about pcdCheck](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=pcdCheck%3A%20&process=pcdCheck) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22pcdCheck%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
