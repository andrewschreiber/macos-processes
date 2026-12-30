---
name: "coreimportd"
summary: "Probably a Spotlight helper that takes part in importing content into the logged-in user's search index. Apple does not document it."
summary_basis: inferred
path: "/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/coreimportd"
kind: agent
launchd_labels: ["com.apple.coreimportd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# coreimportd

Probably a Spotlight helper that takes part in importing content into the logged-in user's search index. Apple does not document it.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/coreimportd)

## Is coreimportd a virus?

The genuine coreimportd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.coreimportd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/coreimportd`.

## What does coreimportd do?

This launchd agent in Apple's Metadata framework offers one Mach service, com.apple.spotlight.ImportAgent, and links the CoreSpotlightImportDaemon, SpotlightIndex and SpotlightServerKit frameworks, which points to Spotlight import work. No source found explains how it divides that work with mds, mdworker or corespotlightd.

**Starts.** On demand.

**Connected with.** Spotlight.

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
- **Mach services:** `com.apple.spotlight.ImportAgent`.

## launchd jobs

- `com.apple.coreimportd` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.coreimportd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about coreimportd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coreimportd%3A%20&process=coreimportd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coreimportd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
