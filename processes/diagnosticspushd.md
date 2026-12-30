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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple Support diagnostics |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26, 27) |
| Discuss | [GitHub issues about diagnosticspushd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diagnosticspushd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diagnosticspushd%3A%20&process=diagnosticspushd) |

## What it does

This per-user launchd agent offers the Mach service com.apple.aps.diagnostics, and its man page lists no configuration options and says users should not run it manually. It links Apple's push, account sign-in, user notification and enhanced logging frameworks, and its client entitlement for enhancedloggingd means it probably also takes part in enhanced logging sessions.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.diagnosticspushd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/diagnosticspushd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- This Mac would probably not handle push notifications for Apple Support diagnostic flows. (inferred)

## What it can reach

- **Entitlements:** 7, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.diagnostics`.
- **Network:** Probably receives messages through the Apple Push Notification service, inferred from its push entitlement, ApplePushService framework and Mach service name. No source lists the hosts it contacts.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.private.aps-connection-initiate`

**Other:** `com.apple.authkit.client.internal`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.enhancedloggingd.client`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`

</details>

## launchd jobs

- `com.apple.diagnosticspushd` (agent): `/System/Library/LaunchAgents/com.apple.diagnosticspushd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss diagnosticspushd

Seen it use too much CPU, or know what is missing here? [Open an issue about diagnosticspushd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diagnosticspushd%3A%20&process=diagnosticspushd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diagnosticspushd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/diagnosticspushd.md)
