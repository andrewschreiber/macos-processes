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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Spotlight |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about managedcorespotlightd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22managedcorespotlightd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=managedcorespotlightd%3A%20&process=managedcorespotlightd) |

## What it does

This launchd agent in Apple's Metadata framework runs as the logged-in user and links CoreSpotlight, SpotlightIndex and SpotlightDaemon, which points to index work rather than the search window. One third-party guide lists it as a corespotlightd helper, but no source found confirms what "managed" means or how its work differs.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.managedcorespotlightd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/managedcorespotlightd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 12, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.managedcorespotlightd`.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.private.kernel.override-cpumon`

**Other:** `com.apple.apfs.unlock`, `com.apple.diagnosticpipeline.request`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.corespotlight.skgupdater`, `com.apple.private.memory.ownership_transfer`, `com.apple.private.roots-installed-read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.symptom_diagnostics.report`, `platform-application`

</details>

## launchd jobs

- `com.apple.managedcorespotlightd` (agent): `/System/Library/LaunchAgents/com.apple.managedcorespotlightd.plist`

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

## Discuss managedcorespotlightd

Seen it use too much CPU, or know what is missing here? [Open an issue about managedcorespotlightd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=managedcorespotlightd%3A%20&process=managedcorespotlightd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22managedcorespotlightd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/managedcorespotlightd.md)
