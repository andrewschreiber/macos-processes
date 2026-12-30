---
name: "bluetoothuserd"
summary: "Handles Bluetooth features of the logged-in user that the main daemon, bluetoothd, cannot handle because it runs as root."
summary_basis: documented
path: "/usr/libexec/bluetoothuserd"
kind: agent
launchd_labels: ["com.apple.bluetoothuserd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# bluetoothuserd

Handles Bluetooth features of the logged-in user that the main daemon, bluetoothd, cannot handle because it runs as root.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Bluetooth |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about bluetoothuserd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22bluetoothuserd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=bluetoothuserd%3A%20&process=bluetoothuserd) |

## What it does

This launchd agent takes no arguments and should not be launched by hand, according to Apple's man page. Its entitlements (Apple Account access, CloudKit, Apple push notifications and IDS, Apple's device-to-device messaging service) suggest it handles the account and iCloud side of Bluetooth, but the man page does not list the exact features.

**History.** The man page says it first appeared in macOS 13 and iOS 16.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.bluetoothuserd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/bluetoothuserd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- User-specific Bluetooth features would probably stop working; the man page does not say which ones. ([inferred](https://manp.gs/mac/8/bluetoothuserd))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceLiverpool`.
- **Entitlements:** 41, among them private user data (1), credentials and keys (2), kernel and hardware (1), Network and iCloud (13). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.bluetoothuserd`, `com.apple.bluetoothuser.xpc`, `com.apple.usernotifications.delegate.com.apple.bluetoothuserd.UserNotification`.
- **Network:** Probably Apple's push notification, iCloud (CloudKit) and IDS services, inferred from its entitlements and frameworks; no source found describes its actual connections.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `com.apple.keystore.device`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.customAccounts`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.ids.device-uuid`, `com.apple.private.ids.identityservicesd`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.high-priority`, `com.apple.private.ids.registration`, `com.apple.security.ts.cloudkit-client`

**Other:** `application-identifier`, `com.apple.QuartzCore.debug`, `com.apple.account.AppleAccount`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.accounts.appleidauthentication.fullaccess`, `com.apple.appletv.pbs.user-profiles`, `com.apple.application-identifier`, `com.apple.authkit.client.private`, `com.apple.bluetooth.system`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.hardened-process`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.private.accounts.allaccounts`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-write`, `com.apple.private.familycircle`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.ts.tmpdir`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.bluetoothuserd` (agent): `/System/Library/LaunchAgents/com.apple.bluetoothuserd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [bluetoothuserd(8)](https://manp.gs/mac/8/bluetoothuserd) (manp.gs, 2021-10-12): Copy of Apple's short man page, which macOS 27.3 does not include locally.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss bluetoothuserd

Seen it use too much CPU, or know what is missing here? [Open an issue about bluetoothuserd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=bluetoothuserd%3A%20&process=bluetoothuserd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22bluetoothuserd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/bluetoothuserd.md)
