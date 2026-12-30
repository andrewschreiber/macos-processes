---
name: "diagnosticservicesd"
summary: "An Apple background service that supports reporting analytics and diagnostics."
summary_basis: documented
path: "/System/Library/CoreServices/diagnosticservicesd"
kind: daemon
launchd_labels: ["com.apple.diagnosticservicesd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# diagnosticservicesd

An Apple background service that supports reporting analytics and diagnostics.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_diagnosticservicesd |
| Starts | On demand |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 27) |
| Discuss | [GitHub issues about diagnosticservicesd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diagnosticservicesd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diagnosticservicesd%3A%20&process=diagnosticservicesd) |

## What it does

Apple's one-line man page does not say which data it handles. launchd runs it as a system daemon under its own account, \_diagnosticservicesd, not root; other processes reach it through the Mach service com.apple.diagnosticservicesd, and it is separate from the similarly named diagnosticd.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.diagnosticservicesd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/diagnosticservicesd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.diagnosticservicesd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

## What it can reach

- **Entitlements:** 6. They show what it may do, not what it does.
- **Mach services:** `com.apple.diagnosticservicesd`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.sandbox.profile:embedded`, `com.apple.proactive.eventtracker`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.ts.tmpdir`, `com.apple.trial.client`, `platform-application`

</details>

## launchd jobs

- `com.apple.diagnosticservicesd` (daemon), session: System: `/System/Library/LaunchDaemons/com.apple.diagnosticservicesd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss diagnosticservicesd

Seen it use too much CPU, or know what is missing here? [Open an issue about diagnosticservicesd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diagnosticservicesd%3A%20&process=diagnosticservicesd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diagnosticservicesd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/diagnosticservicesd.md)
