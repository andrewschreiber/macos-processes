---
name: "neagent"
summary: "Hosts Network Extension plugins, such as VPN and content filter app extensions."
summary_basis: documented
path: "/usr/libexec/neagent"
kind: agent
launchd_labels: ["com.apple.neagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# neagent

Hosts Network Extension plugins, such as VPN and content filter app extensions.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | VPN connections, VPN apps, Content filter apps |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about neagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22neagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=neagent%3A%20&process=neagent) |

## What it does

Its man page says the plugins include NEProvider app extensions from apps. It runs as a launchd agent for the logged-in user and, in developer logs, reports whether a provider app extension started or failed to start.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.neagent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/neagent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.2 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.2 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- VPN connections and content filters with plugins hosted by neagent would probably stop working. (inferred)

## Why it gets busy

- Probably heavy traffic through a hosted VPN or content filter plugin. (inferred)

## What you can do

- If neagent asks for keychain access when an IKEv2 VPN you recognize connects, choose Always Allow. Some users report that the prompt still returns. **Risk:** neagent can then read that VPN credential without asking; Deny prevents the VPN from connecting. ([reported](https://support.cyberghostvpn.com/hc/en-us/articles/360016474019-What-Is-Neagent), not rechecked)
- If a provider app extension does not start, run this in Terminal: log stream --predicate 'subsystem == "com.apple.networkextension"'. Look for neagent lines that say Failed to start extension. **Risk:** Read-only, but the output can name your VPN or filter apps, so check it before sharing. ([reported](https://developer.apple.com/forums/thread/799336), not rechecked)

## What it can reach

- **Entitlements:** 7, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.neagent`, `com.apple.neagent.lsproxy`.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.private.AppSSO.FetchNetworkCredentials`

**Other:** `com.apple.private.ciphermld.allow`, `com.apple.private.ciphermld.dynamicUseCase.allow`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.neagent`, `com.apple.private.skywalk.observe-stats`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## Management profile keys

- `com.apple.vpn.managed`: Sets up VPN connections, including IKEv2, IPsec and third-party or custom VPN apps, not neagent itself. ([source](https://support.apple.com/guide/deployment/dep2d2adb35d/web))
- `com.apple.webcontent-filter`: Configures web content filters, including settings for a vendor's filter plug-in, not neagent itself. ([source](https://developer.apple.com/documentation/devicemanagement/webcontentfilter.md))

## launchd jobs

- `com.apple.neagent` (agent): `/System/Library/LaunchAgents/com.apple.neagent.plist`

## Security history

- [CVE-2025-31218](https://support.apple.com/122716), fixed in macOS Sequoia 15.5: An app may be able to observe the hostnames of new network connections. Apple's entry names the framework, not neagent. Apple names the component NetworkExtension, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Network Extension (App Extension) Not Launching](https://developer.apple.com/forums/thread/799336) (Apple Developer Forums, 2025): Shows neagent log lines for an extension that fails to start, with an Apple engineer's packaging advice.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss neagent

Seen it use too much CPU, or know what is missing here? [Open an issue about neagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=neagent%3A%20&process=neagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22neagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/neagent.md)
