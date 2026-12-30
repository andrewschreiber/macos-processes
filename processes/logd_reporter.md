---
name: "logd_reporter"
summary: "A system daemon that periodically observes logd, the daemon behind macOS unified logging."
summary_basis: documented
path: "/usr/libexec/logd_reporter"
kind: daemon
launchd_labels: ["com.apple.logd_reporter"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# logd\_reporter

A system daemon that periodically observes logd, the daemon behind macOS unified logging.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Unified logging (Console app and the log command) |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 26; VM: macOS 27) |
| Discuss | [GitHub issues about logd\_reporter](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22logd_reporter%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=logd_reporter%3A%20&process=logd_reporter) |

## What it does

launchd runs it as root under the job com.apple.logd\_reporter, which offers no Mach services; Apple's man page says it is only for system use and should not be invoked directly. It links the private CoreAnalytics and DiagnosticRequest frameworks and holds a diagnostic pipeline entitlement, so it probably reports its observations to Apple's analytics and diagnostics systems, but the man page does not say this.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.logd_reporter"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/logd_reporter`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.diagnosticpipeline.request`, `com.apple.private.logging.diagnostic`, `com.apple.security.ts.tmpdir`

</details>

## launchd jobs

- `com.apple.logd_reporter` (daemon): `/System/Library/LaunchDaemons/com.apple.logd_reporter.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [logd\_reporter(8) System Manager's Manual](https://keith.github.io/xcode-man-pages/logd_reporter.8.html) (keith.github.io, 2022-12-19): Web copy of Apple's short man page.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss logd\_reporter

Seen it use too much CPU, or know what is missing here? [Open an issue about logd\_reporter](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=logd_reporter%3A%20&process=logd_reporter) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22logd_reporter%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/logd_reporter.md)
