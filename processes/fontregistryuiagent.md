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

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/fontregistryuiagent)

## Is FontRegistryUIAgent a virus?

The genuine FontRegistryUIAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.FontRegistryUIAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ApplicationServices.framework/Frameworks/ATS.framework/Support/FontRegistryUIAgent.app/Contents/MacOS/FontRegistryUIAgent`.

## What does FontRegistryUIAgent do?

This Apple app bundle in the ATS framework, part of ApplicationServices, is run as the logged-in user by a launchd agent of the same name and offers one Mach service, com.apple.FontRegistry.FontRegistryUIAgent. It links AppKit and CoreText, which fits a small font interface helper, but no source found describes what it displays.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.FontRegistry.FontRegistryUIAgent`.

## launchd jobs

- `com.apple.FontRegistryUIAgent` (agent): `/System/Library/LaunchAgents/com.apple.FontRegistryUIAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about FontRegistryUIAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FontRegistryUIAgent%3A%20&process=FontRegistryUIAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FontRegistryUIAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
