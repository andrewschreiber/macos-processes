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

macOS 15, 26, 27 · Macs and VMs · daemon, runs as \_diagnosticservicesd

[Web page with charts](https://usesour.com/docs/macos/diagnosticservicesd)

## Is diagnosticservicesd a virus?

The genuine diagnosticservicesd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.diagnosticservicesd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/diagnosticservicesd`.

## Can I disable diagnosticservicesd?

**`launchctl disable`** (`com.apple.diagnosticservicesd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does diagnosticservicesd do?

Apple's one-line man page does not say which data it handles. launchd runs it as a system daemon under its own account, \_diagnosticservicesd, not root; other processes reach it through the Mach service com.apple.diagnosticservicesd, and it is separate from the similarly named diagnosticd.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 6. They show what it may do, not what it does.
- **Mach services:** `com.apple.diagnosticservicesd`.

<details><summary>All 6 entitlements</summary>

**Other**

- `com.apple.private.sandbox.profile:embedded`
- `com.apple.proactive.eventtracker`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.ts.tmpdir`
- `com.apple.trial.client`
- `platform-application`

</details>

## launchd jobs

- `com.apple.diagnosticservicesd` (daemon), session: System: `/System/Library/LaunchDaemons/com.apple.diagnosticservicesd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about diagnosticservicesd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diagnosticservicesd%3A%20&process=diagnosticservicesd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diagnosticservicesd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
