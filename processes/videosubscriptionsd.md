---
name: "videosubscriptionsd"
summary: "Probably tracks video streaming subscriptions and accounts that apps register, for use by the Apple TV app."
summary_basis: inferred
path: "/usr/libexec/videosubscriptionsd"
kind: agent
launchd_labels: ["com.apple.videosubscriptionsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# videosubscriptionsd

Probably tracks video streaming subscriptions and accounts that apps register, for use by the Apple TV app.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple TV app, Video streaming apps that register a subscription or user account |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about videosubscriptionsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22videosubscriptionsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=videosubscriptionsd%3A%20&process=videosubscriptionsd) |

## What it does

This launchd agent runs as the logged-in user, offers the service com.apple.VideoSubscriberAccount.videosubscriptionsd and links Apple's Video Subscriber Account framework, which Apple says also supports secure communication with a TV provider's authentication service. The man page says only that it is not meant to be invoked directly.

**History.** The man page is dated November 30, 2016. A third-party guide says the process arrived with macOS 10.12.5, users reported high CPU use on macOS Sierra in 2017, and Apple published no cause.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.videosubscriptionsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/videosubscriptionsd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Apple TV app may not learn about subscriptions in other video apps. ([inferred](https://developer.apple.com/documentation/videosubscriberaccount.md))
- Video apps may fail to read or update the user accounts they register. ([inferred](https://developer.apple.com/documentation/videosubscriberaccount/vsuseraccountmanager.md))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 30, among them private user data (3), credentials and keys (1), Network and iCloud (8). They show what it may do, not what it does.
- **Mach services:** `com.apple.VideoSubscriberAccount.videosubscriptionsd`.
- **Network:** Probably uses iCloud (CloudKit) and Apple's push service, as it holds entitlements for both. No source found describes its actual connections.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.read`, `com.apple.private.tcc.manager.check-by-audit-token`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.serviceNameForContainerMap`

**Other:** `application-identifier`, `com.apple.VideoSubscriberAccount.DeveloperService`, `com.apple.application-identifier`, `com.apple.authkit.client.private`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.applemediaservices`, `com.apple.private.userprofiles.read`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.temporary-exception.*`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.springboard.CFUserNotification`, `com.apple.springboard.remote-alert`, `com.apple.watchlist.private`, `fairplay-client`, `seatbelt-profiles`

</details>

## Files

- `~/Library/Application Support/videosubscriptionsd/VSSubscriptions.sqlite`: Database, with -shm and -wal files, reported by a user in an old Apple Community thread. Not confirmed for macOS 27. ([source](https://web.archive.org/web/20261116220524/https://discussions.apple.com/thread/7908475))

## launchd jobs

- `com.apple.videosubscriptionsd` (agent): `/System/Library/LaunchAgents/com.apple.videosubscriptionsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [App Crash after some days - videosubcriptionsd](https://developer.apple.com/forums/thread/105147) (Apple Developer Forums, 2018-06): Crash report from an iPad on iOS 11.3, not a Mac, showing a crash on the subscription migration queue.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss videosubscriptionsd

Seen it use too much CPU, or know what is missing here? [Open an issue about videosubscriptionsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=videosubscriptionsd%3A%20&process=videosubscriptionsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22videosubscriptionsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/videosubscriptionsd.md)
