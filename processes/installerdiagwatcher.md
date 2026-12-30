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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/installerdiagwatcher)

## Normal or not?

A public osquery rule that flags unexpected long-running root processes allowlists this exact path as expected: /System/Library/PrivateFrameworks/InstallerDiagnostics.framework/Versions/A/Resources/installerdiagwatcher. The same name at another path does not match.

## Is installerdiagwatcher a virus?

The genuine installerdiagwatcher is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.installerdiagwatcher"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/InstallerDiagnostics.framework/Versions/A/Resources/installerdiagwatcher`.

## Can I disable installerdiagwatcher?

**`launchctl disable`** (`com.apple.InstallerDiagnostics.installerdiagwatcher`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does installerdiagwatcher do?

This launchd daemon runs as root, and its job lists no Mach services. It links the private RTCReporting and Seeding frameworks and holds an entitlement for rtcreportingd, so it probably can send reports to Apple and check beta enrollment, though both uses are inferred from names, not confirmed.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All 3 entitlements</summary>

**Other**

- `com.apple.InstallerDiagnostics.PermittedClient`
- `com.apple.private.gpuwrangler`
- `com.apple.private.rtcreportingd`

</details>

## Files

- `/System/Library/LaunchDaemons/com.apple.InstallerDiagnostics.installerdiagwatcher.plist`: The daemon's launchd job file, as listed in a 2023 blog post; not user data. ([source](https://dreness.com/blog/archives/602700))

## launchd jobs

- `com.apple.InstallerDiagnostics.installerdiagwatcher` (daemon): `/System/Library/LaunchDaemons/com.apple.InstallerDiagnostics.installerdiagwatcher.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, fixes specific to this process, what stops working without it, a supported way to turn it off, what it connects to, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about installerdiagwatcher](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=installerdiagwatcher%3A%20&process=installerdiagwatcher) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22installerdiagwatcher%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
