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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Spotlight |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about mdflagwriter](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mdflagwriter%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mdflagwriter%3A%20&process=mdflagwriter) |

## What it does

Part of the Metadata framework in CoreServices, it is a launchd per-user agent that runs as the logged-in user, not root, and registers one Mach service, com.apple.metadata.mdflagwriter. Which flags it writes and which processes call it is not known from public sources.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mdflagwriter"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mdflagwriter`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.metadata.mdflagwriter`.

## launchd jobs

- `com.apple.metadata.mdflagwriter` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.metadata.mdflagwriter.plist`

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

## Discuss mdflagwriter

Seen it use too much CPU, or know what is missing here? [Open an issue about mdflagwriter](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mdflagwriter%3A%20&process=mdflagwriter) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mdflagwriter%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mdflagwriter.md)
