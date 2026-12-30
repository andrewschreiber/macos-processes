---
name: "SetStoreUpdateService"
summary: "Reportedly an XPC service in Apple's private CascadeSets framework that receives items apps donate for Spotlight and Siri suggestions."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/CascadeSets.framework/Versions/A/XPCServices/SetStoreUpdateService.xpc/Contents/MacOS/SetStoreUpdateService"
kind: XPC service
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SetStoreUpdateService

Reportedly an XPC service in Apple's private CascadeSets framework that receives items apps donate for Spotlight and Siri suggestions.

| | |
|---|---|
| Kind | XPC service |
| Runs as | root, logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Spotlight, Siri suggestions, App Intents |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about SetStoreUpdateService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SetStoreUpdateService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SetStoreUpdateService%3A%20&process=SetStoreUpdateService) |

## What it does

A September 2026 analysis on macOS 27.0 describes it as part of Biome, Apple's on-device store of behavioral data, reached when apps donated App Intents entities to Spotlight. It has no launchd job of its own, and Apple does not appear to document it publicly.

**History.** An entitlement database lists the same executable name in iOS 18. In September 2026, users reported many copies running on Macs, one of them on macOS 27.0.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.SetStoreUpdateService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CascadeSets.framework/Versions/A/XPCServices/SetStoreUpdateService.xpc/Contents/MacOS/SetStoreUpdateService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 55.9 MB in 20 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 1.45 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 28 times in the first hour |
| Memory, login screen | 6.2 to 6.3 MB in up to 3 copies (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- An app donates items to Spotlight very often. On macOS 27.0, Ghostty donated on every tab title change, so AI coding agents with animated titles caused a constant stream. ([reported](https://ark.marianposaceanu.com/ghostty-macos-27-spotlight-title-loop))
- Donations from third-party apps are refused. On one macOS 27.0 Mac, the service logged 39,252 error lines in two hours, and sixteen copies ran at once. ([reported](https://ark.marianposaceanu.com/ghostty-macos-27-spotlight-title-loop))

**Normal or not?** Many copies do not prove heavy load. One macOS 27.0 user counted sixteen copies of a few megabytes each and found that Biome was not the main cause of the slowdown.

## What you can do

- Search the system log for "Refusing connection from" with /usr/bin/log show to find the app that keeps donating. **Risk:** Only reads the log; does not stop the refusals. ([reported](https://ark.marianposaceanu.com/ghostty-macos-27-spotlight-title-loop))
- Stop AI coding agents in Ghostty from animating the tab title. For Codex, set terminal\_title to \["project"\]; for Claude Code, set CLAUDE\_CODE\_DISABLE\_TERMINAL\_TITLE=1. **Risk:** Tab titles show less about the agent. The author says the Claude Code variable is not in its public docs and applies only to new sessions. Donations fell but did not stop. ([reported](https://ark.marianposaceanu.com/ghostty-macos-27-spotlight-title-loop))
- Set a fixed title with Ghostty's title option. In one test this cut donations from 209 to 9 per minute. **Risk:** Tabs are harder to tell apart. ([reported](https://ark.marianposaceanu.com/ghostty-macos-27-spotlight-title-loop))

## What it can reach

- **Entitlements:** 11. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.ts.mobile-keybag-access`, `com.apple.security.ts.tmpdir`, `com.apple.spaceattribution.private`, `platform-application`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Ghostty, agent spinners, and the Spotlight loop on macOS 27](https://ark.marianposaceanu.com/ghostty-macos-27-spotlight-title-loop) (ark.marianposaceanu.com, 2026-09-19): Traces the refused donations with logs and compares several workarounds.
2. [J's Entitlement DataBase](https://newosxbook.com/ent.php?exec=SetStoreUpdateService&osVer=iOS18) (newosxbook.com): Lists the iOS 18 entitlements, including the Biome and Cascade services it may look up.
3. [What is setstoreupdateservice and why do I have dozens running?](https://talk.tidbits.com/t/what-is-setstoreupdateservice-and-why-do-i-have-dozens-running/34244) (TidBITS Talk, 2026-09-26): A second user sees dozens of copies. Quitting Alfred and PopClip did not solve it.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss SetStoreUpdateService

Seen it use too much CPU, or know what is missing here? [Open an issue about SetStoreUpdateService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SetStoreUpdateService%3A%20&process=SetStoreUpdateService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SetStoreUpdateService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/setstoreupdateservice.md)
