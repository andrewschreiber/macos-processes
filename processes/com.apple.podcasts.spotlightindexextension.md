---
name: "com.apple.podcasts.SpotlightIndexExtension"
summary: "Probably the part of Apple Podcasts that adds shows and episodes to the Spotlight index."
summary_basis: inferred
path: "/System/Applications/Podcasts.app/Contents/PlugIns/com.apple.podcasts.SpotlightIndexExtension.appex/Contents/MacOS/com.apple.podcasts.SpotlightIndexExtension"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.podcasts.SpotlightIndexExtension

Probably the part of Apple Podcasts that adds shows and episodes to the Spotlight index.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Podcasts, Spotlight |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about com.apple.podcasts.SpotlightIndexExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.podcasts.SpotlightIndexExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.podcasts.SpotlightIndexExtension%3A%20&process=com.apple.podcasts.SpotlightIndexExtension) |

## What it does

It is an app extension inside Podcasts.app and links the Core Spotlight framework. Apple describes reindexing extensions as the way an app rebuilds its search index when the app is not running. That would explain why this process can appear while Podcasts is closed. It runs in the app sandbox and has no launchd job of its own.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.podcasts.SpotlightIndexExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Podcasts.app/Contents/PlugIns/com.apple.podcasts.SpotlightIndexExtension.appex/Contents/MacOS/com.apple.podcasts.SpotlightIndexExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Podcasts results in Spotlight may be missing or outdated, at least until the app updates the index itself. (inferred)

## Why it gets busy

- The system asks an app's reindexing extension to rebuild a missing or outdated index while the app is not running. ([documented](https://developer.apple.com/documentation/corespotlight/regenerating-your-app-s-indexes-on-demand.md))
- Users report near 100% CPU for days on macOS 15 and macOS 26, even with no podcasts downloaded. No cause is confirmed. (reported)

## What you can do

- In System Settings \> Spotlight, turn off Podcasts under Results from Apps, if listed. **Risk:** Podcasts content disappears from Spotlight results. Apple describes this as a results filter, not an indexing switch, and some users say a similar step did not lower CPU use. (reported)
- In Podcasts' Advanced settings, turn off Show Siri Suggestions. **Risk:** No Siri suggestions from Podcasts. At least one user said it did not help. (reported)
- Last resort: one user looked up the process's open files in Activity Monitor, then removed the Podcasts folders under Library/Containers and Library/Group Containers. Back up first. **Risk:** Can erase downloads, settings and local library data. It worked for some users, but another said Podcasts itself then used 100% CPU. (reported)

## What it can reach

- **Entitlements:** 8, among them Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections, but what it connects to, and why, is not documented.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.developer.auto-elect-plugin`, `com.apple.private.corespotlight.internal`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Regenerating your app's indexes on demand](https://developer.apple.com/documentation/corespotlight/regenerating-your-app-s-indexes-on-demand.md) (Apple Developer): Apple explains when the system runs reindexing extensions, without naming Podcasts.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss com.apple.podcasts.SpotlightIndexExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.podcasts.SpotlightIndexExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.podcasts.SpotlightIndexExtension%3A%20&process=com.apple.podcasts.SpotlightIndexExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.podcasts.SpotlightIndexExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.podcasts.spotlightindexextension.md)
