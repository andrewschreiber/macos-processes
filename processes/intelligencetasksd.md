---
name: "intelligencetasksd"
summary: "Maintains the data stores and search indexes behind Apple Intelligence in the background."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/IntelligenceTasksEngine.framework/Support/intelligencetasksd"
kind: agent
launchd_labels: ["com.apple.intelligencetasksd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# intelligencetasksd

Maintains the data stores and search indexes behind Apple Intelligence in the background.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple Intelligence |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about intelligencetasksd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22intelligencetasksd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=intelligencetasksd%3A%20&process=intelligencetasksd) |

## What it does

launchd starts it as an agent for the logged-in user. Apple's man page says it takes no arguments and that users should not launch it manually. Its two Mach services are named for maintenance and for running tasks. Its entitlements cover private Biome, Core Spotlight and Intelligence Platform interfaces, but Apple does not list the individual tasks.

**History.** First appeared in macOS 15.5, per the man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.intelligencetasksd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IntelligenceTasksEngine.framework/Support/intelligencetasksd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.6 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.18 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the upkeep of these stores and indexes, so features that read them could use old or missing data. Apple does not document the effect. (inferred)

## Why it gets busy

- Background maintenance; Apple does not say when it runs or how long it takes. ([documented](https://manp.gs/mac/8/intelligencetasksd))
- Repeated crashes. One developer traced them to the copy inside an iOS 27 simulator. Another user reported very frequent crash alerts. ([reported](https://developer.apple.com/forums/thread/842558))

**Normal or not?** If you use Xcode, check the crash report's parent process. One developer found that the crashing copies had launchd\_sim as parent, so they belonged to the iOS Simulator, not macOS.

## What you can do

- For repeated "quit unexpectedly" alerts, read the parent process in the crash report: launchd\_sim means a simulator crash. No confirmed fix was found. **Risk:** None, only reads a report. ([reported](https://developer.apple.com/forums/thread/842558))

## What it can reach

- **Entitlements:** 15. They show what it may do, not what it does.
- **Mach services:** `com.apple.intelligencetasksd.sets.Maintenance`, `com.apple.intelligencetasksd.tasks.Runner`.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.private.biome.client-identifier`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.ts.mobile-keybag-access`, `com.apple.security.ts.tmpdir`, `platform-application`

</details>

## launchd jobs

- `com.apple.intelligencetasksd` (agent): `/System/Library/LaunchAgents/com.apple.intelligencetasksd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS 27 Beta: Multiple system services repeatedly crashing — unable to use Mac normally](https://developer.apple.com/forums/thread/842558) (Apple Developer Forums, 2026-08): Crash reports from two users. The reply gives the crash stack, ties it to the simulator, and lists steps that failed.
2. [App tests: one simulator, start the app once, per-test limit, keep a failed dry run (\#365)](https://github.com/DrakeAnglin/tilt/pull/366) (GitHub, 2026-12-01): Tests whether the simulator's crash loop stalled UI tests; the stall continued with the daemon off.
3. [CI: named iOS simulator daemon crashes and host resource reports are listed, not red](https://github.com/wwelder/herdrup/pull/47) (GitHub, 2026-12-16): How one project keeps simulator daemon crashes from failing CI runs.
4. [fix: daemon crash reports, captured CLAUDE.md edit](https://github.com/platypeeps/system/pull/723) (GitHub, 2026-11-23): Why its crash reports can show a redacted volume path, which matters for path-based monitoring.
5. [\[CI\] iOS 27 monotouch-test stalls in NSUrlSession redirect tests with simulator daemon crash loops](https://github.com/dotnet/macios/issues/26221) (GitHub, 2026-07-21): Records the crashes alongside iOS 27 simulator test timeouts, but warns they are not a proven cause.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss intelligencetasksd

Seen it use too much CPU, or know what is missing here? [Open an issue about intelligencetasksd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=intelligencetasksd%3A%20&process=intelligencetasksd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22intelligencetasksd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/intelligencetasksd.md)
