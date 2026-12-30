---
name: "FontRegistryUIAgent"
summary: "Probably shows windows or prompts for the macOS font registry, which tracks the fonts available to apps."
summary_basis: inferred
path: "/System/Library/Frameworks/ApplicationServices.framework/Frameworks/ATS.framework/Support/FontRegistryUIAgent.app/Contents/MacOS/FontRegistryUIAgent"
kind: agent
launchd_labels: ["com.apple.FontRegistryUIAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# FontRegistryUIAgent

Probably shows windows or prompts for the macOS font registry, which tracks the fonts available to apps.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about FontRegistryUIAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FontRegistryUIAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FontRegistryUIAgent%3A%20&process=FontRegistryUIAgent) |

## What it does

This Apple app bundle in the ATS framework, part of ApplicationServices, is run as the logged-in user by a launchd agent of the same name and offers one Mach service, com.apple.FontRegistry.FontRegistryUIAgent. It links AppKit and CoreText, which fits a small font interface helper, but no source found describes what it displays.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.FontRegistryUIAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ApplicationServices.framework/Frameworks/ATS.framework/Support/FontRegistryUIAgent.app/Contents/MacOS/FontRegistryUIAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.FontRegistry.FontRegistryUIAgent`.

## launchd jobs

- `com.apple.FontRegistryUIAgent` (agent): `/System/Library/LaunchAgents/com.apple.FontRegistryUIAgent.plist`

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

## Discuss FontRegistryUIAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about FontRegistryUIAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FontRegistryUIAgent%3A%20&process=FontRegistryUIAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FontRegistryUIAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/fontregistryuiagent.md)
