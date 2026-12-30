---
name: "microstackshot"
summary: "Combines microstackshots, small samples of running code, into daily call graph reports saved with the Mac's diagnostic reports."
summary_basis: documented
path: "/usr/libexec/microstackshot"
kind: daemon
launchd_labels: ["com.apple.systemstats.microstackshot_periodic"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# microstackshot

Combines microstackshots, small samples of running code, into daily call graph reports saved with the Mac's diagnostic reports.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Diagnostic reports, Sharing analytics data with Apple |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 27) |
| Discuss | [GitHub issues about microstackshot](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22microstackshot%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=microstackshot%3A%20&process=microstackshot) |

## What it does

The launchd job com.apple.systemstats.microstackshot\_periodic starts it as root; Apple's man page says it works only inside a launchd job and should not be run from the command line. The reports may be sent to Apple if the device is opted into data collection, and a private spindump entitlement means it probably uses spindump to build them.

**History.** The man page is dated March 30, 2017. The launchd job was listed in macOS Catalina 10.15.7 in 2020 and present in macOS 14.4 in 2024.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.systemstats.microstackshot"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/microstackshot`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The daily call graph reports would probably not be saved. (inferred)

## Why it gets busy

- The daily run, when it aggregates call graphs and saves the report. (inferred)

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.spindump.cli`

</details>

## launchd jobs

- `com.apple.systemstats.microstackshot_periodic` (daemon): `/System/Library/LaunchDaemons/com.apple.systemstats.microstackshot_periodic.plist`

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

## Discuss microstackshot

Seen it use too much CPU, or know what is missing here? [Open an issue about microstackshot](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=microstackshot%3A%20&process=microstackshot) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22microstackshot%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/microstackshot.md)
