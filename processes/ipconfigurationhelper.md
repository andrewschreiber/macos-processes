---
name: "IPConfigurationHelper"
summary: "Downloads and parses network configuration data for configd, the macOS network configuration daemon, on demand and without root rights."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/IPConfiguration.framework/Versions/A/XPCServices/IPConfigurationHelper.xpc/Contents/MacOS/IPConfigurationHelper"
kind: XPC service
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# IPConfigurationHelper

Downloads and parses network configuration data for configd, the macOS network configuration daemon, on demand and without root rights.

macOS 15, 26, 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/ipconfigurationhelper)

## Why it gets busy

- The IPConfiguration agent asks it to download or parse network configuration data. ([keith.github.io](https://keith.github.io/xcode-man-pages/IPConfigurationHelper.8.html), documented)
- Probably joining a network whose IPv6 router advertises a provisioning domain with extra information. ([rfc-editor.org](https://www.rfc-editor.org/rfc/rfc8801), inferred)

**Normal or not?** This XPC service normally appears only at times. Apple's source switches it to the unprivileged user nobody at launch, and the man page says users should not launch it manually.

## Is IPConfigurationHelper a virus?

The genuine IPConfigurationHelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.IPConfiguration.IPConfigurationHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IPConfiguration.framework/Versions/A/XPCServices/IPConfigurationHelper.xpc/Contents/MacOS/IPConfigurationHelper`.

## Can I disable IPConfigurationHelper?

- Probably macOS would not get the extra provisioning domain information some IPv6 networks offer. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/bootp/main/IPConfigurationHelper/IPHPvDInfoRequestServer.m), inferred)

## What does IPConfigurationHelper do?

Apple's published source shows one job: fetching and checking details about a network's provisioning domain (PvD) as JSON, per RFC 8801, for configd's root IPConfiguration agent. Results return over XPC, and only clients holding a private Apple entitlement are accepted.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Network connections (Wi-Fi and Ethernet), IPv6 automatic configuration.

**History.** First appeared in macOS 15.0, according to its man page.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** none.
- **Network:** In Apple's published source, it sends an HTTPS GET to https://\<PvD ID\>/.well-known/pvd, bound to the interface configd names. The network supplies the PvD ID, a domain name, so the host varies. The ephemeral session stores no HTTP cache or cookies.

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [IPConfigurationHelper source folder in bootp](https://github.com/apple-oss-distributions/bootp/tree/main/IPConfigurationHelper) (GitHub (Apple OSS Distributions)): Apple's source code, with the request, validation rules and privilege drop.
2. [RFC 8801: Discovering Provisioning Domain Names and Data](https://www.rfc-editor.org/rfc/rfc8801) (RFC Editor): The standard behind the request: when a host may fetch the data and what the JSON contains.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about IPConfigurationHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IPConfigurationHelper%3A%20&process=IPConfigurationHelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IPConfigurationHelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
