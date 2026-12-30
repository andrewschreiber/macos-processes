---
name: "mdflagwriter"
summary: "Probably a small Spotlight metadata helper that writes flags on files for other processes; Apple does not document it."
summary_basis: inferred
path: "/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mdflagwriter"
kind: agent
launchd_labels: ["com.apple.metadata.mdflagwriter"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mdflagwriter

Probably a small Spotlight metadata helper that writes flags on files for other processes; Apple does not document it.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/mdflagwriter)

## Is mdflagwriter a virus?

The genuine mdflagwriter is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mdflagwriter"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mdflagwriter`.

## What does mdflagwriter do?

Part of the Metadata framework in CoreServices, it is a launchd per-user agent that runs as the logged-in user, not root, and registers one Mach service, com.apple.metadata.mdflagwriter. Which flags it writes and which processes call it is not known from public sources.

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
- **Mach services:** `com.apple.metadata.mdflagwriter`.

## launchd jobs

- `com.apple.metadata.mdflagwriter` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.metadata.mdflagwriter.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about mdflagwriter](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mdflagwriter%3A%20&process=mdflagwriter) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mdflagwriter%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
