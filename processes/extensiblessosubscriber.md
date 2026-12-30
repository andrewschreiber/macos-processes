---
name: "ExtensibleSSOSubscriber"
summary: "Probably applies Extensible Single Sign-On settings that an organization sends to a managed Mac through declarative device management."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ExtensibleSSOSubscriber.xpc/Contents/MacOS/ExtensibleSSOSubscriber"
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

# ExtensibleSSOSubscriber

Probably applies Extensible Single Sign-On settings that an organization sends to a managed Mac through declarative device management.

macOS 27 · Macs and VMs · XPC service, runs as \_rmd or logged-in user

[Web page with charts](https://usesour.com/docs/macos/extensiblessosubscriber)

## Why it gets busy

- Probably when a management service adds, changes, or removes an Extensible SSO configuration. (inferred)

## Is ExtensibleSSOSubscriber a virus?

The genuine ExtensibleSSOSubscriber is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.ExtensibleSSOSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ExtensibleSSOSubscriber.xpc/Contents/MacOS/ExtensibleSSOSubscriber`.

## Can I disable ExtensibleSSOSubscriber?

- Extensible SSO and Platform SSO declarations would probably not be applied or updated. (inferred)

## What does ExtensibleSSOSubscriber do?

It is an XPC service inside Apple's private RemoteManagement framework. Its entitlements cover AppSSO configuration, a remote management subscriber role, and protected ExtensibleSSO storage. This suggests that it receives the Extensible SSO declaration and passes the settings to the system's single sign-on layer. Apple documents the declaration, but no page found in this research names the process.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Extensible Single Sign-On, Platform SSO, Declarative device management.

**History.** Apple lists the declaration as available from macOS 27.0; no source found says when this process first appeared.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.2 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 4, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All 4 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.ExtensibleSSO`

**Other**

- `com.apple.application-identifier`
- `com.apple.private.AppSSO.configuration`
- `com.apple.private.remotemanagement.subscriber`

</details>

## Management profile keys

- `com.apple.configuration.extensible-sso`: Configures an Extensible SSO app extension; the link to this process is inferred from its name and entitlements. ([source](https://developer.apple.com/documentation/devicemanagement/extensiblesso.md))
- `PlatformSSO (in com.apple.configuration.extensible-sso)`: Configures Platform SSO; the device installs only one configuration with this key and rejects others. ([source](https://developer.apple.com/documentation/devicemanagement/extensiblesso.md))

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ExtensibleSSOSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ExtensibleSSOSubscriber%3A%20&process=ExtensibleSSOSubscriber) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ExtensibleSSOSubscriber%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
