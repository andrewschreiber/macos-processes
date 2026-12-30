---
name: "fbahelperd"
summary: "Root helper for Apple's Feedback Assistant that gathers logs and runs diagnostic tools needing administrator rights, for bug reports to Apple."
summary_basis: reported
path: "/System/Library/CoreServices/Applications/Feedback Assistant.app/Contents/Library/LaunchServices/fbahelperd"
kind: daemon
launchd_labels: ["com.apple.appleseed.fbahelperd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# fbahelperd

Root helper for Apple's Feedback Assistant that gathers logs and runs diagnostic tools needing administrator rights, for bug reports to Apple.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/fbahelperd)

## Why it gets busy

- Probably when Feedback Assistant collects data for a report. (inferred)

## Is fbahelperd a virus?

The genuine fbahelperd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.appleseed.fbahelperd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Applications/Feedback Assistant.app/Contents/Library/LaunchServices/fbahelperd`.

## Can I disable fbahelperd?

- Feedback Assistant probably could not attach logs and diagnostics that need root access. (inferred)

## What does fbahelperd do?

The launchd daemon is stored inside the Feedback Assistant app; a 2019 security write-up says it was set to accept connections only from that app, and lists its functions then: copy log files, collect install and system logs, sample a process, and run diagnostics for Time Machine, Bluetooth, Wi-Fi and system profiling. The write-up is not linked because it contains exploit code, and its details may not match current macOS.

**Starts.** On demand.

**Connected with.** Feedback Assistant.

**History.** The helper existed by macOS Mojave. Apple fixed a Feedback Assistant race condition in macOS 10.14.4 (March 2019), which an April 2019 security write-up ties to this helper.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 12, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.appleseed.fbahelperd`.

<details><summary>All 12 entitlements</summary>

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `application-identifier`
- `com.apple.MobileAsset.SoftwareUpdate`
- `com.apple.accounts.appleidauthentication.defaultaccess`
- `com.apple.authkit.client.internal`
- `com.apple.authkit.client.private`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.allow-nsurlsession-proxy`
- `com.apple.private.assets.change-daemon-config`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.softwareupdate.preferences`

</details>

## launchd jobs

- `com.apple.appleseed.fbahelperd` (daemon): `/System/Library/LaunchDaemons/com.apple.appleseed.fbahelperd.plist`

## Security history

- [CVE-2019-8565](https://support.apple.com/HT209600), fixed in macOS Mojave 10.14.4: A malicious application may be able to gain root privileges. Apple names the component Feedback Assistant, not this process.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about fbahelperd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fbahelperd%3A%20&process=fbahelperd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fbahelperd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
