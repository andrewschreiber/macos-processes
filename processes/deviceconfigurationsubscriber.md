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

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_rmd, logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Declarative device management, Device management (MDM) |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about DeviceConfigurationSubscriber](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DeviceConfigurationSubscriber%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DeviceConfigurationSubscriber%3A%20&process=DeviceConfigurationSubscriber) |

## What it does

This XPC service in Apple's private RemoteManagement framework holds a private remote management subscriber entitlement, links the DeviceConfiguration framework and has an entitlement listing allowed provider IDs, so it probably passes settings, not known which, to that framework. Published macOS Sequoia logs show remotemanagementd loading siblings such as SecuritySubscriber and AccountSubscriber as plugins that fetch configurations, apply them and report status, but were not found to name this process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.DeviceConfigurationSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/DeviceConfigurationSubscriber.xpc/Contents/MacOS/DeviceConfigurationSubscriber`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably, the managed configurations it handles, not known which, would not be applied or reported. (inferred)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.application-identifier`, `com.apple.private.device-configuration.provider.allowed-provider-ids`, `com.apple.private.remotemanagement.subscriber`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss DeviceConfigurationSubscriber

Seen it use too much CPU, or know what is missing here? [Open an issue about DeviceConfigurationSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DeviceConfigurationSubscriber%3A%20&process=DeviceConfigurationSubscriber) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DeviceConfigurationSubscriber%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/deviceconfigurationsubscriber.md)
