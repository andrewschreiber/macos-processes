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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about coreidvd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coreidvd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coreidvd%3A%20&process=coreidvd) |

## What it does

This per-user launchd agent offers one listed Mach service, com.apple.coreidvd.web-presentment.xpc, whose name suggests a part in presenting an ID to a website, though Apple's man page does not say so. It links Apple's CoreIDV frameworks, PassKitCore, LocalAuthentication and CoreBluetooth.

**History.** The man page, dated January 8, 2024, says coreidvd first appeared in macOS 15.0.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.coreidv.coreidvd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/coreidvd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably website requests to verify your identity with a digital ID, judging by its web-presentment service name, not a test. (inferred)

## What it can reach

- **Entitlements:** 7, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.coreidvd.web-presentment.xpc`.
- **Network:** Its connections are not documented. Its entitlements cover Bluetooth and Apple's private IDS messaging, and it links CloudKit and Network, which shows only what it may use.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.private.ids.messaging`

**Other:** `com.apple.application-identifier`, `com.apple.bluetooth.system`, `com.apple.private.application-service-browse`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `platform-application`

</details>

## launchd jobs

- `com.apple.coreidvd` (agent): `/System/Library/LaunchAgents/com.apple.coreidvd.plist`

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

## Discuss coreidvd

Seen it use too much CPU, or know what is missing here? [Open an issue about coreidvd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coreidvd%3A%20&process=coreidvd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coreidvd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/coreidvd.md)
