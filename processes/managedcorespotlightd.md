---
name: "managedcorespotlightd"
summary: "Probably a companion to corespotlightd that works on indexes of content apps hand to Spotlight. No Apple description was found."
summary_basis: inferred
path: "/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/managedcorespotlightd"
kind: agent
launchd_labels: ["com.apple.managedcorespotlightd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# managedcorespotlightd

Probably a companion to corespotlightd that works on indexes of content apps hand to Spotlight. No Apple description was found.

macOS 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/managedcorespotlightd)

## Is managedcorespotlightd a virus?

The genuine managedcorespotlightd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.managedcorespotlightd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/managedcorespotlightd`.

## What does managedcorespotlightd do?

This launchd agent in Apple's Metadata framework runs as the logged-in user and links CoreSpotlight, SpotlightIndex and SpotlightDaemon, which points to index work rather than the search window. One third-party guide lists it as a corespotlightd helper, but no source found confirms what "managed" means or how its work differs.

**Starts.** On demand.

**Connected with.** Spotlight.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 12, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.managedcorespotlightd`.

<details><summary>All 12 entitlements</summary>

**Kernel and hardware**

- `com.apple.private.kernel.override-cpumon`

**Other**

- `com.apple.apfs.unlock`
- `com.apple.diagnosticpipeline.request`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.corespotlight.skgupdater`
- `com.apple.private.memory.ownership_transfer`
- `com.apple.private.roots-installed-read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.symptom_diagnostics.report`
- `platform-application`

</details>

## launchd jobs

- `com.apple.managedcorespotlightd` (agent): `/System/Library/LaunchAgents/com.apple.managedcorespotlightd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about managedcorespotlightd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=managedcorespotlightd%3A%20&process=managedcorespotlightd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22managedcorespotlightd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
