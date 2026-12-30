---
name: "diagnosticspushd"
summary: "Background process that manages push notifications for Apple Support diagnostic flows and is started by macOS itself."
summary_basis: documented
path: "/usr/libexec/diagnosticspushd"
kind: agent
launchd_labels: ["com.apple.diagnosticspushd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# diagnosticspushd

Background process that manages push notifications for Apple Support diagnostic flows and is started by macOS itself.

macOS 15, 26, 27 · Seen in a VM, not yet on a Mac · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/diagnosticspushd)

## Is diagnosticspushd a virus?

The genuine diagnosticspushd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.diagnosticspushd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/diagnosticspushd`.

## Can I disable diagnosticspushd?

- This Mac would probably not handle push notifications for Apple Support diagnostic flows. (inferred)

## What does diagnosticspushd do?

This per-user launchd agent offers the Mach service com.apple.aps.diagnostics, and its man page lists no configuration options and says users should not run it manually. It links Apple's push, account sign-in, user notification and enhanced logging frameworks, and its client entitlement for enhancedloggingd means it probably also takes part in enhanced logging sessions.

**Starts.** On demand.

**Connected with.** Apple Support diagnostics.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 7, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.diagnostics`.
- **Network:** Probably receives messages through the Apple Push Notification service, inferred from its push entitlement, ApplePushService framework and Mach service name. No source lists the hosts it contacts.

<details><summary>All 7 entitlements</summary>

**Network and iCloud**

- `com.apple.private.aps-connection-initiate`

**Other**

- `com.apple.authkit.client.internal`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.private.enhancedloggingd.client`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`

</details>

## launchd jobs

- `com.apple.diagnosticspushd` (agent): `/System/Library/LaunchAgents/com.apple.diagnosticspushd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about diagnosticspushd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diagnosticspushd%3A%20&process=diagnosticspushd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diagnosticspushd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
