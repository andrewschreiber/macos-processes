---
name: "hybridsearchd"
summary: "Powers on-device search, according to its man page, running in the background as the logged-in user."
summary_basis: documented
path: "/usr/libexec/hybridsearchd"
kind: agent
launchd_labels: ["com.apple.hybridsearchd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# hybridsearchd

Powers on-device search, according to its man page, running in the background as the logged-in user.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about hybridsearchd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22hybridsearchd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=hybridsearchd%3A%20&process=hybridsearchd) |

## What it does

Its per-user launchd agent offers two Mach services, for indexing and search, under the com.apple.generativesearch name. It links Apple's HybridSearch and HybridSearchRuntime frameworks, and its entitlements cover model inference, the media analysis service, calendar data and Biome data.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.hybridsearchd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/hybridsearchd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.78 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably on-device search that depends on it. Apple's man page does not say which apps or features use it. (inferred)

## Why it gets busy

- Probably when it builds or updates its search index, as its launchd job registers an indexing service. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: calendars.
- **Entitlements:** 17, among them private user data (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.generativesearch.server.indexing`, `com.apple.generativesearch.server.search`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.calendars`

**Other:** `com.apple.TapToRadarKit.service-access`, `com.apple.application-identifier`, `com.apple.mediaanalysisd.client`, `com.apple.modelmanager.inference`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.generativesearch.client.index`, `com.apple.private.generativesearch.client.search`, `com.apple.private.generativesearch.client.summaries`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.security.daemon-container`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.ts.daemon-container`, `com.apple.usermanagerd.persona.fetch`

</details>

## launchd jobs

- `com.apple.hybridsearchd` (agent): `/System/Library/LaunchAgents/com.apple.hybridsearchd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss hybridsearchd

Seen it use too much CPU, or know what is missing here? [Open an issue about hybridsearchd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=hybridsearchd%3A%20&process=hybridsearchd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22hybridsearchd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/hybridsearchd.md)
