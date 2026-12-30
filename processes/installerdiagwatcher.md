---
name: "installerdiagwatcher"
summary: "Probably watches for macOS installation or update problems, as part of Apple's private InstallerDiagnostics framework. Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/InstallerDiagnostics.framework/Versions/A/Resources/installerdiagwatcher"
kind: daemon
launchd_labels: ["com.apple.InstallerDiagnostics.installerdiagwatcher"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# installerdiagwatcher

Probably watches for macOS installation or update problems, as part of Apple's private InstallerDiagnostics framework. Apple does not document it.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about installerdiagwatcher](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22installerdiagwatcher%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=installerdiagwatcher%3A%20&process=installerdiagwatcher) |

## What it does

This launchd daemon runs as root, and its job lists no Mach services. It links the private RTCReporting and Seeding frameworks and holds an entitlement for rtcreportingd, so it probably can send reports to Apple and check beta enrollment, though both uses are inferred from names, not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.installerdiagwatcher"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/InstallerDiagnostics.framework/Versions/A/Resources/installerdiagwatcher`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.InstallerDiagnostics.installerdiagwatcher`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

## Why it gets busy

**Normal or not?** A public osquery rule that flags unexpected long-running root processes allowlists this exact path as expected: /System/Library/PrivateFrameworks/InstallerDiagnostics.framework/Versions/A/Resources/installerdiagwatcher. The same name at another path does not match.

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.InstallerDiagnostics.PermittedClient`, `com.apple.private.gpuwrangler`, `com.apple.private.rtcreportingd`

</details>

## Files

- `/System/Library/LaunchDaemons/com.apple.InstallerDiagnostics.installerdiagwatcher.plist`: The daemon's launchd job file, as listed in a 2023 blog post; not user data. ([source](https://dreness.com/blog/archives/602700))

## launchd jobs

- `com.apple.InstallerDiagnostics.installerdiagwatcher` (daemon): `/System/Library/LaunchDaemons/com.apple.InstallerDiagnostics.installerdiagwatcher.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- What stops working without it
- A supported way to turn it off
- Why it gets busy
- Fixes specific to this process
- What it connects to

## Discuss installerdiagwatcher

Seen it use too much CPU, or know what is missing here? [Open an issue about installerdiagwatcher](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=installerdiagwatcher%3A%20&process=installerdiagwatcher) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22installerdiagwatcher%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/installerdiagwatcher.md)
