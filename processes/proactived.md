---
name: "proactived"
summary: "Provides a suggestions service for the Shortcuts app, in the background for the logged-in user."
summary_basis: documented
path: "/usr/libexec/proactived"
kind: agent
launchd_labels: ["com.apple.proactived"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# proactived

Provides a suggestions service for the Shortcuts app, in the background for the logged-in user.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Shortcuts app suggestions |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26) |
| Discuss | [GitHub issues about proactived](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22proactived%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=proactived%3A%20&process=proactived) |

## What it does

This launchd agent offers one Mach service, com.apple.proactive.ProactiveSuggestionClientModel.xpc, and links Apple's EventKit calendar framework; Apple's man page says it has no configuration options and users should not run it manually. Its entitlements cover Biome read and write, protected storage named proactivepredictions and DuetExpertCenter, and requests about Focus (Do Not Disturb) mode configuration.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.proactived"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/proactived`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Shortcuts suggestions would probably be missing or out of date; no source found describes the full effect. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: calendars.
- **Entitlements:** 10, among them private user data (1), protected system storage (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.proactive.ProactiveSuggestionClientModel.xpc`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.DuetExpertCenter`, `com.apple.private.security.storage.proactivepredictions`, `com.apple.rootless.storage.proactivepredictions`

**Other:** `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.donotdisturb.modeconfiguration.request.client-identifiers`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.proactive.ProactiveSuggestionClientModel.xpc`

</details>

## launchd jobs

- `com.apple.proactived` (agent): `/System/Library/LaunchAgents/com.apple.proactived.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss proactived

Seen it use too much CPU, or know what is missing here? [Open an issue about proactived](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=proactived%3A%20&process=proactived) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22proactived%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/proactived.md)
