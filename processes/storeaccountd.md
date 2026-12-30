---
name: "storeaccountd"
summary: "Background agent in Apple's CommerceKit framework that probably handles the signed-in account for Mac App Store and other Apple media purchases."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CommerceKit.framework/Versions/A/Resources/storeaccountd"
kind: agent
launchd_labels: ["com.apple.storeaccountd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# storeaccountd

Background agent in Apple's CommerceKit framework that probably handles the signed-in account for Mac App Store and other Apple media purchases.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | App Store, Apple Books (iBooks in old reports) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about storeaccountd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22storeaccountd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=storeaccountd%3A%20&process=storeaccountd) |

## What it does

This launchd agent runs as the logged-in user, offers the Mach service com.apple.storeaccountd, and has entitlements for full access to Apple Account data, all system accounts, Apple media services and shared keychain groups. It is separate from accountsd, which manages accounts system-wide, and no Apple document describing it was found.

**History.** User reports show it already existed in OS X Yosemite 10.10.1.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.storeaccountd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CommerceKit.framework/Versions/A/Resources/storeaccountd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably store sign-in, and purchases or downloads needing the store account. (inferred)

## Why it gets busy

- On OS X Yosemite 10.10.1, a user saw about 100% CPU while iBooks was open without Wi-Fi. ([reported](https://web.archive.org/web/20261116221040/https://discussions.apple.com/thread/6672349), not rechecked)

## What you can do

- If it is busy while Books is open offline, connect to Wi-Fi or quit Books; one user on Yosemite 10.10.1 said either stopped the load. **Risk:** Closes your open book; the old report may not apply to current macOS. ([reported](https://web.archive.org/web/20261116221040/https://discussions.apple.com/thread/6672349), not rechecked)

## What it can reach

- **Entitlements:** 11, among them credentials and keys (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.storeaccountd`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.private.LocalAuthentication.CallerName`, `com.apple.private.LocalAuthentication.CallerPID`, `keychain-access-groups`

**Other:** `com.apple.accounts.appleaccount.fullaccess`, `com.apple.private.accounts.allaccounts`, `com.apple.private.adid`, `com.apple.private.applemediaservices`, `com.apple.private.domain-extension`, `com.apple.private.fpsd.client`, `com.apple.private.storedownloadd.customdownloadpath`, `com.apple.security.attestation.access`

</details>

## launchd jobs

- `com.apple.storeaccountd` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.storeaccountd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [iBooks runs "storeaccountd" process that runs CPU at 100% and drain battery](https://web.archive.org/web/20261116234542/https://discussions.apple.com/thread/6648299) (Apple Community, archived copy): Old user reports of high CPU use and battery drain with iBooks open. No confirmed cause.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss storeaccountd

Seen it use too much CPU, or know what is missing here? [Open an issue about storeaccountd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=storeaccountd%3A%20&process=storeaccountd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22storeaccountd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/storeaccountd.md)
