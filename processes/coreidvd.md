---
name: "coreidvd"
summary: "Manages identity verification operations in the background for the logged-in user, who should not launch it directly."
summary_basis: documented
path: "/usr/libexec/coreidvd"
kind: agent
launchd_labels: ["com.apple.coreidvd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# coreidvd

Manages identity verification operations in the background for the logged-in user, who should not launch it directly.

macOS 26, 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/coreidvd)

## Is coreidvd a virus?

The genuine coreidvd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.coreidv.coreidvd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/coreidvd`.

## Can I disable coreidvd?

- Probably website requests to verify your identity with a digital ID, judging by its web-presentment service name, not a test. (inferred)

## What does coreidvd do?

This per-user launchd agent offers one listed Mach service, com.apple.coreidvd.web-presentment.xpc, whose name suggests a part in presenting an ID to a website, though Apple's man page does not say so. It links Apple's CoreIDV frameworks, PassKitCore, LocalAuthentication and CoreBluetooth.

**Starts.** On demand.

**History.** The man page, dated January 8, 2024, says coreidvd first appeared in macOS 15.0.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 7, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.coreidvd.web-presentment.xpc`.
- **Network:** Its connections are not documented. Its entitlements cover Bluetooth and Apple's private IDS messaging, and it links CloudKit and Network, which shows only what it may use.

<details><summary>All 7 entitlements</summary>

**Network and iCloud**

- `com.apple.private.ids.messaging`

**Other**

- `com.apple.application-identifier`
- `com.apple.bluetooth.system`
- `com.apple.private.application-service-browse`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.security.application-groups`
- `platform-application`

</details>

## launchd jobs

- `com.apple.coreidvd` (agent): `/System/Library/LaunchAgents/com.apple.coreidvd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about coreidvd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coreidvd%3A%20&process=coreidvd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coreidvd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
