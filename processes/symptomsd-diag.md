---
name: "symptomsd-diag"
summary: "Probably collects logs, performance traces and other diagnostic data when macOS detects a problem, and handles Apple's diagnostic requests."
summary_basis: inferred
path: "/usr/libexec/symptomsd-diag"
kind: daemon and agent
launchd_labels: ["com.apple.symptomsd-diag.agent","com.apple.symptomsd-diag"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# symptomsd-diag

Probably collects logs, performance traces and other diagnostic data when macOS detects a problem, and handles Apple's diagnostic requests.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about symptomsd-diag](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22symptomsd-diag%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=symptomsd-diag%3A%20&process=symptomsd-diag) |

## What it does

It runs as a root launchd daemon, which offers Mach services for symptom diagnostics and a diagnostic pipeline with tasking, and as an agent under the logged-in user. It links the private frameworks AutoBugCaptureCore and DiagnosticRequestService and is entitled to host diagnostic extensions; no man page or public Apple description was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.symptomsd-diag"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/symptomsd-diag`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 3.1 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed only some of its launchd jobs, in a group of 140. The image, a VM without a display, booted, stayed up and passed our checks. We did not test removing it alone or in full.

**`launchctl disable`** (`com.apple.symptomsd-diag`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it was still loaded after a restart. [Tested with 80 others](../METHOD.md).

- Probably automatic diagnostic collection for detected problems and handling of diagnostic pipeline requests. (inferred)

## Why it gets busy

- Probably when it gathers logs or a tailspin trace after a detected problem. Its entitlements cover logging administration and tailspin output, but no source confirms the load. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 25, among them private user data (1), protected system storage (1), Network and iCloud (7). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.symptom_diagnostics_collection`, `com.apple.aps.diagnosticpipeline.tasking`, `com.apple.diagnosticpipeline.service`.
- **Network:** Probably Apple's CloudKit and push notification services: it holds entitlements for both, and one Mach service is named for push tasking. No source lists its hosts or what it sends.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.AppDataContainers`

**Network and iCloud:** `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.buddyAccess`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemLaunchDaemonAccess`, `com.apple.private.cloudkit.systemService`

**Other:** `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.DiagnosticExtensions.extensionHost`, `com.apple.application-identifier`, `com.apple.awdd.manager-access`, `com.apple.diagnosticpipeline.admin`, `com.apple.diagnosticpipeline.request`, `com.apple.private.CacheDelete`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.logging.admin`, `com.apple.private.osanalytics.defaults.allow`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.security.system-groups`, `com.apple.symptom_diagnostics.collect`, `com.apple.tailspin.dump-output`

</details>

## launchd jobs

- `com.apple.symptomsd-diag.agent` (agent): `/System/Library/LaunchAgents/com.apple.symptomsd-diag.plist`
- `com.apple.symptomsd-diag` (daemon): `/System/Library/LaunchDaemons/com.apple.symptomsd-diag.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss symptomsd-diag

Seen it use too much CPU, or know what is missing here? [Open an issue about symptomsd-diag](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=symptomsd-diag%3A%20&process=symptomsd-diag) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22symptomsd-diag%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/symptomsd-diag.md)
