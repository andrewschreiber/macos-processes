---
name: "callverificationd"
summary: "Probably handles Apple's call verification messages for the logged-in user, working with the Mac's phone call and Apple Account services."
summary_basis: inferred
path: "/usr/libexec/callverificationd"
kind: agent
launchd_labels: ["com.apple.callverificationd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# callverificationd

Probably handles Apple's call verification messages for the logged-in user, working with the Mac's phone call and Apple Account services.

macOS 27 · Seen in a VM, not yet on a Mac · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/callverificationd)

## Is callverificationd a virus?

The genuine callverificationd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.callverificationd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/callverificationd`.

## What does callverificationd do?

This Apple launchd agent registers the Mach service com.apple.aps.callverification, has entitlements to start push connections and talk to callservicesd, and links frameworks for Apple Account sign-in, phone numbers and scheduled background tasks. No public Apple description was found, so what it verifies, and when, is not known.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 27)

## What it can reach

- **Entitlements:** 7, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.callverification`.
- **Network:** Probably receives messages through the Apple Push Notification service, inferred from its push entitlement, ApplePushService framework and Mach service name. Any other servers are not known.

<details><summary>All 7 entitlements</summary>

**Network and iCloud**

- `com.apple.private.aps-connection-initiate`

**Other**

- `com.apple.CommCenter.fine-grained`
- `com.apple.authkit.client.internal`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.telephonyutilities.callservicesd`

</details>

## launchd jobs

- `com.apple.callverificationd` (agent): `/System/Library/LaunchAgents/com.apple.callverificationd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about callverificationd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=callverificationd%3A%20&process=callverificationd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22callverificationd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
