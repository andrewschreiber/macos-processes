---
name: "nehelper"
summary: "Gives client programs the saved configuration of Apple's Network Extension framework and applies changes to it."
summary_basis: documented
path: "/usr/libexec/nehelper"
kind: daemon
launchd_labels: ["com.apple.nehelper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# nehelper

Gives client programs the saved configuration of Apple's Network Extension framework and applies changes to it.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | VPN configurations, Content filters and other network extensions, Privacy & Security \> Local Network |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about nehelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22nehelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=nehelper%3A%20&process=nehelper) |

## What it does

launchd runs it as root, and it serves the Mach services com.apple.nehelper and com.apple.networkd\_privileged. Its entitlements cover writing Network Extension configuration, the system keychain, and kernel network policies, and a user's log from macOS 26.6.2 shows it logging local network access decisions for apps such as Google Chrome.

**History.** The man page is dated March 3, 2017. Local network privacy, for which users have seen nehelper log decisions, came to the Mac in macOS 15.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.nehelper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/nehelper`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.83 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.6 to 2.7 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Programs that use Network Extension probably cannot read or change their configuration, such as VPN or content filter settings. (inferred)

## What you can do

- If an app is wrongly denied local network access on macOS 27.2 or later, reset its permission: in System Settings \> Privacy & Security \> Local Network, select it and click the remove button. **Risk:** The saved choice is lost, and the app must ask again. ([documented](https://developer.apple.com/documentation/technotes/tn3179-understanding-local-network-privacy.md))
- If local network permissions misbehave on macOS 15.0, update to macOS 15.1 or later and test again. Apple says 15.1 fixed a number of these bugs. **Risk:** System update; first check that your VPN and filter apps support it. ([documented](https://developer.apple.com/documentation/technotes/tn3179-understanding-local-network-privacy.md))
- Do not expect ending nehelper to clear a wrong local network denial; for one user on macOS 26.6.2, the denial stayed. **Risk:** May interrupt programs reading or changing network extension settings. ([reported](https://developer.apple.com/forums/thread/844209))

## What it can reach

- **Entitlements:** 21, among them protected system storage (1), credentials and keys (3), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.nehelper`, `com.apple.networkd_privileged`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.NetworkExtension`

**Credentials and keys:** `com.apple.private.system-keychain`, `com.apple.securityd.systemkeychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.skywalk.register-kernel-pipe`

**Network and iCloud:** `com.apple.private.networkextension.configuration`

**Other:** `com.apple.SystemConfiguration.SCPreferences-write-access`, `com.apple.locationd.effective_bundle`, `com.apple.private.appfirewallbootstrap`, `com.apple.private.appfirewallclient`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.associated-domains`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.corewifi`, `com.apple.private.neagent-client`, `com.apple.private.neconfiguration-write-access`, `com.apple.private.necp.match`, `com.apple.private.necp.policies`, `com.apple.private.nehelper.privileged`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.wifi.bypass-location-services`

</details>

## Files

- `/Library/Preferences/com.apple.networkextension.plist`: Network Extension preferences. A forum user reports that stale local network decisions persisted until this file was deleted, which may also erase other network settings, such as VPN configurations. ([source](https://developer.apple.com/forums/thread/844209))

## Management profile keys

- `com.apple.vpn.managed`: Configures a VPN, not the nehelper process itself. ([source](https://developer.apple.com/documentation/devicemanagement/vpn.md))
- `com.apple.webcontent-filter`: Configures web content filters, not the nehelper process itself. ([source](https://developer.apple.com/documentation/devicemanagement/webcontentfilter.md))

## launchd jobs

- `com.apple.nehelper` (daemon): `/System/Library/LaunchDaemons/com.apple.nehelper.plist`

## Security history

- [CVE-2025-31218](https://support.apple.com/en-us/122716), fixed in macOS Sequoia 15.5: An app may be able to observe the hostnames of new network connections. Apple names the component NetworkExtension, not this process.
- [CVE-2025-30426](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: An app may be able to enumerate a user's installed apps. Apple names the component NetworkExtension, not this process.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to

## Discuss nehelper

Seen it use too much CPU, or know what is missing here? [Open an issue about nehelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=nehelper%3A%20&process=nehelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22nehelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/nehelper.md)
