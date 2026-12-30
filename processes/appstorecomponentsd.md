---
name: "appstorecomponentsd"
summary: "Probably the helper for Apple's private AppStoreComponents framework, which appears to supply App Store content and purchase functions to other software."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AppStoreComponents.framework/Support/appstorecomponentsd"
kind: agent
launchd_labels: ["com.apple.appstorecomponentsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# appstorecomponentsd

Probably the helper for Apple's private AppStoreComponents framework, which appears to supply App Store content and purchase functions to other software.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | App Store |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about appstorecomponentsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appstorecomponentsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appstorecomponentsd%3A%20&process=appstorecomponentsd) |

## What it does

This launchd agent runs as the logged-in user and offers the service com.apple.appstorecomponentsd.xpc. Its entitlements cover App Store background services, Apple media services, Apple accounts and payments, which suggests a part in account and purchase tasks, but no Apple documentation of its exact job was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.appstorecomponentsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppStoreComponents.framework/Support/appstorecomponentsd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- On macOS 27 beta 2, a writer cites many reports of this process and appstoreagent each using up to 150% CPU. The article traces only appstoreagent to a retry loop after a database error. ([reported](https://www.xda-developers.com/used-gpt-5-5-figure-out-laptop-battery-drain-found-bug/))

## What it can reach

- **Entitlements:** 24, among them credentials and keys (1), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.appstorecomponentsd.xpc`, `com.apple.private.appintents.delegate.com.apple.appstorecomponentsd`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `com.apple.private.icloud-account-access`, `com.apple.private.network.socket-delegate`, `com.apple.symptoms.NetworkOfInterest`

**Other:** `application-identifier`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.authkit.client.internal`, `com.apple.itunesstored.private`, `com.apple.payment.all-access`, `com.apple.payment.amp-card-enrollment`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.appstoreagent`, `com.apple.private.appstored`, `com.apple.private.biometrickit.allow-default`, `com.apple.private.commerce`, `com.apple.private.commercekit.appstore`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.jetpackassetd`, `com.apple.private.jetpackassetd.system-client`, `com.apple.private.logging.diagnostic`, `com.apple.runningboard.jetengine`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.symptom_analytics.query`

</details>

## Files

- `~/Library/Caches/com.apple.appstorecomponentsd`: Cache folder listed in a 2023 troubleshooting guide; not confirmed on macOS 27. ([source](https://www.switchingtomac.com/?p=25216))

## launchd jobs

- `com.apple.appstorecomponentsd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.appstorecomponentsd.plist`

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
- What it connects to

## Discuss appstorecomponentsd

Seen it use too much CPU, or know what is missing here? [Open an issue about appstorecomponentsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appstorecomponentsd%3A%20&process=appstorecomponentsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appstorecomponentsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/appstorecomponentsd.md)
