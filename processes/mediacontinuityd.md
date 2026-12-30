---
name: "mediacontinuityd"
summary: "Handles coexistence between Continuity features, which let a Mac work together with other Apple devices."
summary_basis: documented
path: "/usr/libexec/mediacontinuityd"
kind: agent
launchd_labels: ["com.apple.mediacontinuityd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mediacontinuityd

Handles coexistence between Continuity features, which let a Mac work together with other Apple devices.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Continuity |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about mediacontinuityd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mediacontinuityd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mediacontinuityd%3A%20&process=mediacontinuityd) |

## What it does

Its man page does not say which Continuity features it covers or how it coordinates them. This launchd agent runs as the logged-in user, should not be started by hand, offers one Mach service, com.apple.mediacontinuitykit.coex, and links Apple's MediaContinuityKit framework.

**History.** The man page, dated January 31, 2025, says it first appeared in macOS 16.0, but macOS 15's successor shipped as macOS 26.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mediacontinuityd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/mediacontinuityd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.mediacontinuitykit.coex`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.sandbox.profile:embedded`, `platform-application`

</details>

## launchd jobs

- `com.apple.mediacontinuityd` (agent): `/System/Library/LaunchAgents/com.apple.mediacontinuityd.plist`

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

## Discuss mediacontinuityd

Seen it use too much CPU, or know what is missing here? [Open an issue about mediacontinuityd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mediacontinuityd%3A%20&process=mediacontinuityd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mediacontinuityd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mediacontinuityd.md)
