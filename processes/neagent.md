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

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/neagent)

## Why it gets busy

- Probably heavy traffic through a hosted VPN or content filter plugin. (inferred)

## What you can do

- If neagent asks for keychain access when an IKEv2 VPN you recognize connects, choose Always Allow. Some users report that the prompt still returns. **Risk:** neagent can then read that VPN credential without asking; Deny prevents the VPN from connecting. ([support.cyberghostvpn.com](https://support.cyberghostvpn.com/hc/en-us/articles/360016474019-What-Is-Neagent), reported, not rechecked)
- If a provider app extension does not start, run this in Terminal: log stream --predicate 'subsystem == "com.apple.networkextension"'. Look for neagent lines that say Failed to start extension. **Risk:** Read-only, but the output can name your VPN or filter apps, so check it before sharing. ([developer.apple.com](https://developer.apple.com/forums/thread/799336), reported, not rechecked)

## Is neagent a virus?

The genuine neagent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.neagent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/neagent`.

## Can I disable neagent?

- VPN connections and content filters with plugins hosted by neagent would probably stop working. (inferred)

## What does neagent do?

Its man page says the plugins include NEProvider app extensions from apps. It runs as a launchd agent for the logged-in user and, in developer logs, reports whether a provider app extension started or failed to start.

**Starts.** On demand.

**Connected with.** VPN connections, VPN apps, Content filter apps.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.2 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.2 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 7, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.neagent`, `com.apple.neagent.lsproxy`.

<details><summary>All 7 entitlements</summary>

**Network and iCloud**

- `com.apple.private.AppSSO.FetchNetworkCredentials`

**Other**

- `com.apple.private.ciphermld.allow`
- `com.apple.private.ciphermld.dynamicUseCase.allow`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.neagent`
- `com.apple.private.skywalk.observe-stats`
- `com.apple.security.exception.mach-lookup.global-name`

</details>

## Management profile keys

- `com.apple.vpn.managed`: Sets up VPN connections, including IKEv2, IPsec and third-party or custom VPN apps, not neagent itself. ([source](https://support.apple.com/guide/deployment/dep2d2adb35d/web))
- `com.apple.webcontent-filter`: Configures web content filters, including settings for a vendor's filter plug-in, not neagent itself. ([source](https://developer.apple.com/documentation/devicemanagement/webcontentfilter.md))

## launchd jobs

- `com.apple.neagent` (agent): `/System/Library/LaunchAgents/com.apple.neagent.plist`

## Security history

- [CVE-2025-31218](https://support.apple.com/122716), fixed in macOS Sequoia 15.5: An app may be able to observe the hostnames of new network connections. Apple's entry names the framework, not neagent. Apple names the component NetworkExtension, not this process.

## Discussion elsewhere

1. [Network Extension (App Extension) Not Launching](https://developer.apple.com/forums/thread/799336) (Apple Developer Forums, 2025): Shows neagent log lines for an extension that fails to start, with an Apple engineer's packaging advice.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about neagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=neagent%3A%20&process=neagent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22neagent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
