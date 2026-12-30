---
name: "sportsd"
summary: "Probably handles background sports data for Apple apps, updated through Apple's push service. Apple does not document it."
summary_basis: inferred
path: "/usr/libexec/sportsd"
kind: agent
launchd_labels: ["com.apple.sportsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# sportsd

Probably handles background sports data for Apple apps, updated through Apple's push service. Apple does not document it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about sportsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sportsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sportsd%3A%20&process=sportsd) |

## What it does

It runs as a per-user launchd agent, com.apple.sportsd, and links the private SportsKit framework, ApplePushService, AppleMediaServices and BackgroundSystemTasks. One of its Mach services has "session" in its name, which suggests that other software connects to it to follow sports sessions.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.sportsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/sportsd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- Probably incoming push messages; one entitlement name suggests that pushes can reach it during dark wake, when the display is off. (inferred)

## What it can reach

- **Entitlements:** 11, among them Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.sportsd`, `com.apple.sportsd.session.xpc`, `com.apple.sportsd.xpc`.
- **Network:** Probably receives Apple Push Notification service messages, based on its push entitlements and Mach service. Its AppleMediaServices link suggests requests to Apple media servers too, but no source confirms specific hosts.

<details><summary>All entitlements</summary>

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.private.aps-connection-initiate`

**Other:** `adi-client`, `com.apple.private.applemediaservices`, `com.apple.private.dark-wake-push`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.watchlist.private.suppression`, `fairplay-client`

</details>

## launchd jobs

- `com.apple.sportsd` (agent): `/System/Library/LaunchAgents/com.apple.sportsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss sportsd

Seen it use too much CPU, or know what is missing here? [Open an issue about sportsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sportsd%3A%20&process=sportsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sportsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sportsd.md)
