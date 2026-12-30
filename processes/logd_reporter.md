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

macOS 14, 15, 26, 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/logd_reporter)

## Is logd\_reporter a virus?

The genuine logd\_reporter is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.logd_reporter"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/logd_reporter`.

## What does logd\_reporter do?

launchd runs it as root under the job com.apple.logd\_reporter, which offers no Mach services; Apple's man page says it is only for system use and should not be invoked directly. It links the private CoreAnalytics and DiagnosticRequest frameworks and holds a diagnostic pipeline entitlement, so it probably reports its observations to Apple's analytics and diagnostics systems, but the man page does not say this.

**Starts.** On demand.

**Connected with.** Unified logging (Console app and the log command).

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 26; VM: macOS 27)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All 3 entitlements</summary>

**Other**

- `com.apple.diagnosticpipeline.request`
- `com.apple.private.logging.diagnostic`
- `com.apple.security.ts.tmpdir`

</details>

## launchd jobs

- `com.apple.logd_reporter` (daemon): `/System/Library/LaunchDaemons/com.apple.logd_reporter.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [logd\_reporter(8) System Manager's Manual](https://keith.github.io/xcode-man-pages/logd_reporter.8.html) (keith.github.io, 2022-12-19): Web copy of Apple's short man page.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about logd\_reporter](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=logd_reporter%3A%20&process=logd_reporter) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22logd_reporter%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
