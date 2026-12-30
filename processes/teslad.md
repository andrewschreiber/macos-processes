---
name: "teslad"
summary: "Probably fetches Automated Device Enrollment settings from Apple, which tell an organization's Mac which management service to use."
summary_basis: inferred
path: "/usr/libexec/teslad"
kind: daemon
launchd_labels: ["com.apple.devicemanagementclient.teslad"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# teslad

Probably fetches Automated Device Enrollment settings from Apple, which tell an organization's Mac which management service to use.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/teslad)

## Why it gets busy

- Probably when a Mac checks for enrollment settings, for example during setup. (inferred)
- Probably an Apple push message about device enrollment, as launchd registers a push Mach service for it. (inferred)

## What you can do

- If automated enrollment fails, check that the network allows iprofiles.apple.com on TCP port 443. The host's link to teslad is inferred. **Risk:** Low, but firewall or proxy changes affect other devices on the network. ([support.apple.com](https://support.apple.com/en-us/101555), inferred)

## Is teslad a virus?

The genuine teslad is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.devicemanagementclient.cloudconfigd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/teslad`.

## Can I disable teslad?

- Automated Device Enrollment would probably get no settings, so an organization's Mac might not enroll in management during setup. (inferred)

## What does teslad do?

It runs as a root launchd daemon with the signing identifier com.apple.devicemanagementclient.cloudconfigd and links Apple's device enrollment, MDM client, device identity and push libraries. No Apple description of the Mac daemon was found.

**Starts.** On demand.

**Connected with.** Automated Device Enrollment, Apple Business and Apple School Manager, Device management (MDM), Setup Assistant.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 14, among them credentials and keys (4), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.managedconfiguration.teslad.deppush-prod`, `com.apple.managedconfiguration.teslad`.
- **Network:** Probably contacts Apple's device enrollment servers and receives Apple push messages. Apple lists iprofiles.apple.com, TCP port 443, for enrollment profiles but does not name teslad, and the exact hosts are not confirmed.

<details><summary>All 14 entitlements</summary>

**Credentials and keys**

- `com.apple.keystore.sik.access`
- `com.apple.private.applecredentialmanager.allow`
- `com.apple.private.system-keychain`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.mobileactivationd.network-security-disabled`

**Other**

- `application-identifier`
- `com.apple.mobileactivationd.bridge`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.private.MobileContainerManager.otherIdLookup`
- `com.apple.private.lockdown.finegrained-get`
- `com.apple.security.attestation.access`
- `com.apple.security.system-groups`

</details>

## launchd jobs

- `com.apple.devicemanagementclient.teslad` (daemon): `/System/Library/LaunchDaemons/com.apple.devicemanagementclient.teslad.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Apple iPad Air device failing to enroll through ABM with "failed to retrieve configuration" error](https://developer.apple.com/forums/thread/786660) (Apple Developer Forums): Shows a teslad cloud configuration error from an iPad, not a Mac, during a failed enrollment.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about teslad](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=teslad%3A%20&process=teslad) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22teslad%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
