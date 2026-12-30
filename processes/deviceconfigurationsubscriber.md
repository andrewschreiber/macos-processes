---
name: "DeviceConfigurationSubscriber"
summary: "Probably applies certain device management configurations for Apple's declarative device management system. Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/DeviceConfigurationSubscriber.xpc/Contents/MacOS/DeviceConfigurationSubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# DeviceConfigurationSubscriber

Probably applies certain device management configurations for Apple's declarative device management system. Apple does not document it.

macOS 27 · Macs and VMs · XPC service, runs as \_rmd or logged-in user

[Web page with charts](https://usesour.com/docs/macos/deviceconfigurationsubscriber)

## Is DeviceConfigurationSubscriber a virus?

The genuine DeviceConfigurationSubscriber is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.DeviceConfigurationSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/DeviceConfigurationSubscriber.xpc/Contents/MacOS/DeviceConfigurationSubscriber`.

## Can I disable DeviceConfigurationSubscriber?

- Probably, the managed configurations it handles, not known which, would not be applied or reported. (inferred)

## What does DeviceConfigurationSubscriber do?

This XPC service in Apple's private RemoteManagement framework holds a private remote management subscriber entitlement, links the DeviceConfiguration framework and has an entitlement listing allowed provider IDs, so it probably passes settings, not known which, to that framework. Published macOS Sequoia logs show remotemanagementd loading siblings such as SecuritySubscriber and AccountSubscriber as plugins that fetch configurations, apply them and report status, but were not found to name this process.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Declarative device management, Device management (MDM).

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All 3 entitlements</summary>

**Other**

- `com.apple.application-identifier`
- `com.apple.private.device-configuration.provider.allowed-provider-ids`
- `com.apple.private.remotemanagement.subscriber`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about DeviceConfigurationSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DeviceConfigurationSubscriber%3A%20&process=DeviceConfigurationSubscriber) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DeviceConfigurationSubscriber%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
