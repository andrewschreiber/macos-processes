---
name: "CloudKeychainProxy"
summary: "Helps sync iCloud Keychain by passing sync data between the Mac's security code and iCloud key-value storage."
summary_basis: documented
path: "/System/Library/Frameworks/Security.framework/Versions/A/Resources/CloudKeychainProxy.bundle/Contents/MacOS/CloudKeychainProxy"
kind: agent
launchd_labels: ["com.apple.security.cloudkeychainproxy3"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CloudKeychainProxy

Helps sync iCloud Keychain by passing sync data between the Mac's security code and iCloud key-value storage.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/cloudkeychainproxy)

## Why it gets busy

- Changes in iCloud key-value storage or the keychain lock state, both listed as start events in an older published launchd job. (documented)
- A slow memory leak, which two users on macOS Mojave and Catalina saw grow until the Mac ran short of RAM. ([developer.apple.com](https://developer.apple.com/forums/thread/121858), reported)

**Normal or not?** No source gives a normal range, but memory use that rises for days and never falls matches the leak users reported on macOS Mojave and Catalina.

## What you can do

- If its memory use keeps growing, sign out of iCloud on that Mac. Two users on Mojave or Catalina said this helped, one within minutes. **Risk:** iCloud features stop while signed out, you must choose to keep or delete local keychain data, and you lose access to shared password groups. ([developer.apple.com](https://developer.apple.com/forums/thread/121858), reported)
- Turn off Sync this Mac under Passwords in iCloud settings instead of signing out. No source confirms that this stops the memory growth. **Risk:** Passwords, passkeys and credit cards stay on this Mac but stop syncing, and shared password groups become unavailable. ([support.apple.com](https://support.apple.com/en-ke/109016), inferred)

## Is CloudKeychainProxy a virus?

The genuine CloudKeychainProxy is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.security.cloudkeychainproxy3"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Security.framework/Versions/A/Resources/CloudKeychainProxy.bundle/Contents/MacOS/CloudKeychainProxy`.

## Can I disable CloudKeychainProxy?

- iCloud Keychain syncing on this Mac would probably fail or fall behind. (inferred)

**Supported way to turn it off.** System Settings \> \[your name\] \> iCloud \> Passwords \> Sync this Mac. In macOS Sonoma or earlier, the item is Passwords & Keychain.

## What does CloudKeychainProxy do?

Apple's published source for older versions says it exists because the main security code cannot link against Foundation, which provides the iCloud key-value storage interface. It runs as a launchd agent for the logged-in user, and Apple's security guide says the signed list of trusted devices, the syncing circle, is kept in that storage.

**Starts.** On demand.

**Connected with.** iCloud Keychain, Passwords app, Passwords in iCloud settings (Sync this Mac).

**History.** The man page is dated November 2, 2016.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 6, among them protected system storage (1), credentials and keys (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.security.cloudkeychainproxy3`.
- **Network:** It exchanges sync data through iCloud key-value storage. No source found lists its servers or says whether it opens connections itself.

<details><summary>All 6 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.SFAnalytics`

**Credentials and keys**

- `keychain-access-groups`
- `keychain-cloud-circle`
- `keychain-sync-updates`

**Other**

- `application-identifier`
- `com.apple.developer.ubiquity-kvstore-identifier`

</details>

## Management profile keys

- `allowCloudKeychainSync (com.apple.applicationaccess)`: False disables iCloud Keychain synchronization. Available since macOS 10.12, not allowed with user enrollment, and deprecated on unsupervised devices. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.security.cloudkeychainproxy3` (agent): `/System/Library/LaunchAgents/com.apple.security.cloudkeychainproxy3.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [CloudKeychainProxy problems](https://developer.apple.com/forums/thread/121858) (Apple Developer Forums, 2019-08): First-hand reports of the leak on Mojave and Catalina, with a 2023 follow-up but no reply from Apple staff.

## What is missing

Result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about CloudKeychainProxy](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CloudKeychainProxy%3A%20&process=CloudKeychainProxy) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CloudKeychainProxy%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
