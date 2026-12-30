---
name: "ASConfigurationSubscriber"
summary: "Probably applies settings from an organization's device management service to Apple's sign-in framework, AuthenticationServices. We found no public description."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ASConfigurationSubscriber.xpc/Contents/MacOS/ASConfigurationSubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ASConfigurationSubscriber

Probably applies settings from an organization's device management service to Apple's sign-in framework, AuthenticationServices. We found no public description.

macOS 14, 15, 26, 27 · Macs and VMs · XPC service, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/asconfigurationsubscriber)

## Is ASConfigurationSubscriber a virus?

The genuine ASConfigurationSubscriber is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.AuthenticationServices.ASConfigurationSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ASConfigurationSubscriber.xpc/Contents/MacOS/ASConfigurationSubscriber`.

## What does ASConfigurationSubscriber do?

This XPC service in Apple's private RemoteManagement framework holds a private remote management subscriber entitlement and links AuthenticationServicesCore and RemoteManagementStore, which suggests that it reads managed sign-in configurations; which ones is not confirmed. Another entitlement names Safari's protected storage, so it probably reads or writes data there.

**Starts.** No launchd job of its own: another program or the system starts it.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 4, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All 4 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.Safari`

**Other**

- `com.apple.application-identifier`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.remotemanagement.subscriber`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ASConfigurationSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ASConfigurationSubscriber%3A%20&process=ASConfigurationSubscriber) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ASConfigurationSubscriber%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
