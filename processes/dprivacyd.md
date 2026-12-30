---
name: "dprivacyd"
summary: "Runs Apple's differential privacy system, adding random noise to usage statistics and preparing reports for Apple when analytics sharing is on."
summary_basis: reported
path: "/usr/libexec/dprivacyd"
kind: daemon
launchd_labels: ["com.apple.dprivacyd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# dprivacyd

Runs Apple's differential privacy system, adding random noise to usage statistics and preparing reports for Apple when analytics sharing is on.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Share Mac Analytics, Analytics & Improvements settings, QuickType and emoji suggestions, Safari usage statistics |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 27) |
| Discuss | [GitHub issues about dprivacyd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dprivacyd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dprivacyd%3A%20&process=dprivacyd) |

## What it does

Researchers identify it as the daemon behind the DifferentialPrivacy framework, with a privacy budget that limits how much is contributed. On this system it has both a root daemon job and a per-user agent job.

**History.** Researchers documented it in macOS 10.12. A 2026 audit found some older privacy mechanisms in macOS 14.2 were gone from 15.6.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.dprivacyd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/dprivacyd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.2 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.18 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |
| Memory, login screen | 2.3 MB (1 run) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.dprivacyd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Probably only differentially private statistics collection and reporting to Apple would stop. No source describes other effects. (inferred)

**Supported way to turn it off.** System Settings \> Privacy & Security \> Analytics & Improvements \> Share Mac Analytics. This stops sharing analytics with Apple. The process may still appear.

## Why it gets busy

- Periodic report generation, every 18 hours in a 2017 study of macOS 10.12. Current timing may differ. ([reported](https://ar5iv.labs.arxiv.org/html/1709.02753))
- Periodic database and report cleanup, every 12 and 24 hours in the same macOS 10.12 study. ([reported](https://ar5iv.labs.arxiv.org/html/1709.02753))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 18, among them private user data (1), protected system storage (1), kernel and hardware (1), Network and iCloud (3). They show what it may do, not what it does.
- **Network:** Apple says records are sent to it over TLS once per day, without device identifiers. Sources do not say whether dprivacyd or another process connects.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.rootless.storage.dprivacyd_storage`

**Kernel and hardware:** `com.apple.private.kernel.override-cpumon`

**Network and iCloud:** `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.security.ts.cloudkit-client`

**Other:** `application-identifier`, `com.apple.DPSubmissionService.allow`, `com.apple.authkit.client.internal`, `com.apple.private.accounts.allaccounts`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-write`, `com.apple.private.dprivacyd.allow`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.screentime-communication`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.system-groups`

</details>

## Files

- `/private/var/db/DifferentialPrivacy`: Main data folder. A 2026 audit of macOS 14.2 and 15.6 found an SQLite database here, DifferentialPrivacyClassC.db. ([source](https://arxiv.org/html/2605.21378))
- `/private/var/db/DifferentialPrivacy/Reports`: Generated reports with privatized data. ([source](https://ar5iv.labs.arxiv.org/html/1709.02753))
- `/private/var/db/DifferentialPrivacy/Retired`: A later maintenance task moves reports here. ([source](https://arxiv.org/html/2605.21378))

## Management profile keys

- `allowDiagnosticSubmission`: In the com.apple.applicationaccess payload, false stops automatic submission of diagnostic reports to Apple. Apple's text does not name dprivacyd. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.dprivacyd` (daemon): `/System/Library/LaunchDaemons/com.apple.dprivacyd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Auditing Apple's DifferentialPrivacy.framework: Implementation Bugs, Misconfigurations, and Practical Risks](https://arxiv.org/html/2605.21378) (arxiv.org, 2026-05-20): Tests privacy guarantees on macOS 14.2 and 15.6, with Apple's response.
2. [Privacy Loss in Apple's Implementation of Differential Privacy on MacOS 10.12](https://ar5iv.labs.arxiv.org/html/1709.02753) (ar5iv.labs.arxiv.org, 2017): Reverse engineers the daemon, database, privacy budget and scheduled tasks.
3. [Learning with Privacy at Scale](https://machinelearning.apple.com/research/learning-with-privacy-at-scale) (machinelearning.apple.com, 2017-12): Apple's account of the system, including where to see records in Console. It does not cover the process name.

## Not known yet

- How to tell normal work from a problem
- Fixes specific to this process

## Discuss dprivacyd

Seen it use too much CPU, or know what is missing here? [Open an issue about dprivacyd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dprivacyd%3A%20&process=dprivacyd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dprivacyd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/dprivacyd.md)
