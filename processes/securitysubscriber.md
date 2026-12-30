---
name: "SecuritySubscriber"
summary: "Handles certificates and identities that an organization sends through declarative device management, and reports the managed certificates back."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/SecuritySubscriber.xpc/Contents/MacOS/SecuritySubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SecuritySubscriber

Handles certificates and identities that an organization sends through declarative device management, and reports the managed certificates back.

macOS 14, 15, 26, 27 · Macs and VMs · XPC service, runs as \_rmd or logged-in user

[Web page with charts](https://usesour.com/docs/macos/securitysubscriber)

## Why it gets busy

- Device management processes certificate or identity configurations, or collects the certificate list for a status report. ([derflounder.wordpress.com](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/), reported)

**Normal or not?** It can start with no certificate to install: in a published macOS Sequoia log it found no certificate or identity configurations in device scope and finished processing.

## Is SecuritySubscriber a virus?

The genuine SecuritySubscriber is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.SecuritySubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/SecuritySubscriber.xpc/Contents/MacOS/SecuritySubscriber`.

## Can I disable SecuritySubscriber?

- Certificates and identities sent as declarative configurations would probably not be installed or updated. (inferred)
- The management server would probably not get an updated managed certificate list. (inferred)

## What does SecuritySubscriber do?

This XPC service is one of several "subscribers" in Apple's private RemoteManagement framework, and its entitlements include access to the system keychain. Published macOS Sequoia logs show it processing com.apple.configuration.security.certificate and com.apple.configuration.security.identity in device and user scope, and publishing the security.certificate.list status item.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Declarative device management, Managed certificates and identities.

**History.** Apple lists the configurations it processes as available from macOS 14; the process itself appears in macOS Sequoia logs published in August 2025.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.5 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 6, among them credentials and keys (3). They show what it may do, not what it does.

<details><summary>All 6 entitlements</summary>

**Credentials and keys**

- `com.apple.keystore.sik.access`
- `com.apple.private.system-keychain`
- `keychain-access-groups`

**Other**

- `com.apple.application-identifier`
- `com.apple.private.remotemanagement.subscriber`
- `com.apple.usermanagerd.persona.background`

</details>

## Management profile keys

- `com.apple.configuration.security.certificate`: Declarative configuration, not a classic profile payload, that installs a certificate from a referenced credential asset, from macOS 14. ([source](https://developer.apple.com/documentation/devicemanagement/securitycertificate.md))
- `com.apple.configuration.security.identity`: Declarative configuration, not a classic profile payload, that installs a certificate identity from a referenced credential asset, from macOS 14. ([source](https://developer.apple.com/documentation/devicemanagement/securityidentity.md))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Reading DDM logging on macOS Sequoia](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/) (Der Flounder, 2025-08-19): Long real log excerpt showing this process and other subscribers at work.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about SecuritySubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SecuritySubscriber%3A%20&process=SecuritySubscriber) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SecuritySubscriber%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
