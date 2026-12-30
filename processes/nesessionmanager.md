---
name: "nesessionmanager"
summary: "Starts and stops Network Extension sessions, such as VPNs and content filters, and maintains their network configuration and policy."
summary_basis: documented
path: "/usr/libexec/nesessionmanager"
kind: daemon
launchd_labels: ["com.apple.nesessionmanager"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# nesessionmanager

Starts and stops Network Extension sessions, such as VPNs and content filters, and maintains their network configuration and policy.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | VPN in System Settings, Third-party VPN apps, Content filter and network security apps, Privacy & Security \> Local Network permissions (reported) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about nesessionmanager](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22nesessionmanager%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=nesessionmanager%3A%20&process=nesessionmanager) |

## What it does

This root launchd daemon publishes separate Mach services for content filters, flow divert tokens and system extensions, and manages sessions whose provider code comes from vendors' app or system extensions. Its entitlements also cover private network policy (NECP) access and URL filter notifications.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.nesessionmanager"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/nesessionmanager`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2 to 2.1 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- VPN and content filter sessions probably cannot start, stop or keep their network policy. (inferred)

## Why it gets busy

- Repeated attempts to reinstall Local Network path rules: one user on macOS 26.6.2 logged a rising retry counter, another on macOS 27 five retries. Neither measured CPU use, and Apple has not confirmed a cause. ([reported](https://developer.apple.com/forums/thread/844209))

## What you can do

- Remove an unused VPN configuration: in System Settings \> VPN, click the Info button next to the service, then Remove Configuration. **Risk:** That VPN is unavailable until set up again; have the account and server details first. ([documented](https://support.apple.com/guide/mac-help/mchl34b6f853/mac))
- Run sudo launchctl stop com.apple.nesessionmanager, then sudo launchctl start com.apple.nesessionmanager. A developer reported that this works. **Risk:** Expect active VPN and filter sessions to be interrupted. An Apple support engineer replied that Apple does not support this approach. ([reported](https://developer.apple.com/forums/thread/729034))

## What it can reach

- **Entitlements:** 22, among them protected system storage (1), credentials and keys (2), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.nesessionmanager`, `com.apple.nesessionmanager.content-filter`, `com.apple.nesessionmanager.flow-divert-token`, `com.apple.nesessionmanager.system-extensions`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.NetworkExtension`

**Credentials and keys:** `com.apple.private.system-keychain`, `keychain-access-groups`

**Network and iCloud:** `com.apple.networking.ethernet.user-access`, `com.apple.private.network.socket-delegate`, `com.apple.private.networkextension.configuration`

**Other:** `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.corewifi`, `com.apple.private.darwin-notification.restrict-post.nesessionmanager.url-filter-fail-closed`, `com.apple.private.darwin-notification.restrict-post.nesessionmanager.url-prefilter-ready`, `com.apple.private.neagent-client`, `com.apple.private.necp.match`, `com.apple.private.necp.policies`, `com.apple.private.nehelper.privileged`, `com.apple.private.skywalk.default-drop`, `com.apple.private.skywalk.observe-stats`, `com.apple.private.system-extensions.extension-point`, `com.apple.private.xpc.protected-services`, `com.apple.private.xpc.smd-job-submit`, `com.apple.runningboard.dontterminate`, `com.apple.symptom_diagnostics.report`, `com.apple.wlan.authentication`

</details>

## Files

- `/Library/Preferences/com.apple.networkextension.plist`: Reported to hold Local Network rules. A user who deleted it found the Local Network list cleared, and Chrome asked for permission again. ([source](https://developer.apple.com/forums/thread/844209))

## Management profile keys

- `com.apple.vpn.managed`: Configures a VPN, on the device and user channels on macOS. ([source](https://developer.apple.com/documentation/devicemanagement/vpn.md))
- `com.apple.webcontent-filter`: Configures web content filters, on the device channel from macOS 10.15. ([source](https://developer.apple.com/documentation/devicemanagement/webcontentfilter.md))

## launchd jobs

- `com.apple.nesessionmanager` (daemon): `/System/Library/LaunchDaemons/com.apple.nesessionmanager.plist`

## Security history

- [CVE-2025-31218](https://support.apple.com/122716), fixed in macOS Sequoia 15.5: An app may be able to observe the hostnames of new network connections. Apple names the component NetworkExtension, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [nesessionmanager “Resetting VPN On Demand” after sleep/wake](https://developer.apple.com/forums/thread/813735) (Apple Developer Forums): A VPN developer reports this log message after sleep and wake on macOS 14 and 15.
2. [nesessionmanager exits with active Packet Tunnel sessions and causes NEProviderStopReasonInternalError](https://developer.apple.com/forums/thread/840958) (Apple Developer Forums): An iOS 26.5.2 report, not macOS: the daemon is ended over its memory limit and tunnels drop.
3. [Is there official way to restart nesessionmanger on macOS instead of killing it?](https://developer.apple.com/forums/thread/729034) (Apple Developer Forums): Covers the launchctl restart and the Apple engineer's reply that it is not supported.
4. [nesessionmanager sometimes not deallocating tunnel on VPN disconnect](https://developer.apple.com/forums/thread/739094) (Apple Developer Forums): A developer thread about a tunnel sometimes not released after the VPN disconnects.

## Not known yet

- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss nesessionmanager

Seen it use too much CPU, or know what is missing here? [Open an issue about nesessionmanager](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=nesessionmanager%3A%20&process=nesessionmanager) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22nesessionmanager%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/nesessionmanager.md)
