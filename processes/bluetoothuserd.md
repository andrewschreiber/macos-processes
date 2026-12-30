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

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/bluetoothuserd)

## Is bluetoothuserd a virus?

The genuine bluetoothuserd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.bluetoothuserd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/bluetoothuserd`.

## Can I disable bluetoothuserd?

- User-specific Bluetooth features would probably stop working; the man page does not say which ones. ([manp.gs](https://manp.gs/mac/8/bluetoothuserd), inferred)

## What does bluetoothuserd do?

This launchd agent takes no arguments and should not be launched by hand, according to Apple's man page. Its entitlements (Apple Account access, CloudKit, Apple push notifications and IDS, Apple's device-to-device messaging service) suggest it handles the account and iCloud side of Bluetooth, but the man page does not list the exact features.

**Starts.** On demand.

**Connected with.** Bluetooth.

**History.** The man page says it first appeared in macOS 13 and iOS 16.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceLiverpool`.
- **Entitlements:** 41, among them private user data (1), credentials and keys (2), kernel and hardware (1), Network and iCloud (13). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.bluetoothuserd`, `com.apple.bluetoothuser.xpc`, `com.apple.usernotifications.delegate.com.apple.bluetoothuserd.UserNotification`.
- **Network:** Probably Apple's push notification, iCloud (CloudKit) and IDS services, inferred from its entitlements and frameworks; no source found describes its actual connections.

<details><summary>All 41 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Credentials and keys**

- `com.apple.keystore.device`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-services`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.customAccounts`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.ids.device-uuid`
- `com.apple.private.ids.identityservicesd`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.high-priority`
- `com.apple.private.ids.registration`
- `com.apple.security.ts.cloudkit-client`

**Other**

- `application-identifier`
- `com.apple.QuartzCore.debug`
- `com.apple.account.AppleAccount`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.accounts.appleidauthentication.fullaccess`
- `com.apple.appletv.pbs.user-profiles`
- `com.apple.application-identifier`
- `com.apple.authkit.client.private`
- `com.apple.bluetooth.system`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.hardened-process`
- `com.apple.developer.ubiquity-kvstore-identifier`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.read-write`
- `com.apple.private.familycircle`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.process-info`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.ts.tmpdir`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.bluetoothuserd` (agent): `/System/Library/LaunchAgents/com.apple.bluetoothuserd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [bluetoothuserd(8)](https://manp.gs/mac/8/bluetoothuserd) (manp.gs, 2021-10-12): Copy of Apple's short man page, which macOS 27.3 does not include locally.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about bluetoothuserd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=bluetoothuserd%3A%20&process=bluetoothuserd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22bluetoothuserd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
