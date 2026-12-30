---
name: "appleaccounttransparencyd"
summary: "Stores Apple Account transparency events for the signed-in user and provides them to approved system software."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/AppleAccountTransparency.framework/Versions/A/Resources/appleaccounttransparencyd"
kind: agent
launchd_labels: ["com.apple.appleaccounttransparencyd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# appleaccounttransparencyd

Stores Apple Account transparency events for the signed-in user and provides them to approved system software.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple Account |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about appleaccounttransparencyd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appleaccounttransparencyd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appleaccounttransparencyd%3A%20&process=appleaccounttransparencyd) |

## What it does

Launchd starts this per-user agent on demand, and other software reaches it only through the com.apple.appleaccount.transparency Mach service. Clients with the basic entitlement can fetch events, those that also hold a utility entitlement can create, change and delete them, and Apple's man page does not define a transparency event or say which apps show them.

**History.** The man page is dated March 10, 2026. A MacRumors forum commenter listed the daemon as new in the iOS 26.5 betas. The first macOS version with it is not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.appleaccounttransparencyd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppleAccountTransparency.framework/Versions/A/Resources/appleaccounttransparencyd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- System software that requests these events would probably get no answer. Which visible features depend on it is not known. (inferred)

## What it can reach

- **Entitlements:** 18, among them credentials and keys (1), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.appleaccount.transparency`, `com.apple.appleaccounttransparencyd.aps`.
- **Network:** Its entitlements allow outgoing connections and Apple Push Notification service connections, and it registers a Mach service whose name ends in .aps. Which servers it contacts, and why, is not documented.

<details><summary>All entitlements</summary>

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.private.aps-connection-initiate`, `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.authkit.client.internal`, `com.apple.cdp.telemetry`, `com.apple.developer.hardened-process`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.accounts.allaccounts`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.daemon-container`, `com.apple.private.security.protected-system-container`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.ts.daemon-container`, `com.apple.transparencyd.aet`

</details>

## Files

- `~/Library/Group Containers/group.com.apple.appleaccount.transparency/transparency.db`: SQLite database of the current user's transparency events. ([source](https://manp.gs/mac/8/appleaccounttransparencyd))
- `/System/Library/LaunchAgents/com.apple.appleaccounttransparencyd.plist`: Launchd property list that registers the agent. ([source](https://manp.gs/mac/8/appleaccounttransparencyd))

## launchd jobs

- `com.apple.appleaccounttransparencyd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.appleaccounttransparencyd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [APPLEACCOUNTTRANSPARENCYD(8)](https://manp.gs/mac/8/appleaccounttransparencyd) (manp.gs, 2026-03-10): Web copy of Apple's man page, with client entitlements and the database path.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss appleaccounttransparencyd

Seen it use too much CPU, or know what is missing here? [Open an issue about appleaccounttransparencyd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appleaccounttransparencyd%3A%20&process=appleaccounttransparencyd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appleaccounttransparencyd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/appleaccounttransparencyd.md)
