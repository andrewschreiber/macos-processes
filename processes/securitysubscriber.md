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

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_rmd, logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Declarative device management, Managed certificates and identities |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about SecuritySubscriber](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SecuritySubscriber%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SecuritySubscriber%3A%20&process=SecuritySubscriber) |

## What it does

This XPC service is one of several "subscribers" in Apple's private RemoteManagement framework, and its entitlements include access to the system keychain. Published macOS Sequoia logs show it processing com.apple.configuration.security.certificate and com.apple.configuration.security.identity in device and user scope, and publishing the security.certificate.list status item.

**History.** Apple lists the configurations it processes as available from macOS 14; the process itself appears in macOS Sequoia logs published in August 2025.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.SecuritySubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/SecuritySubscriber.xpc/Contents/MacOS/SecuritySubscriber`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.5 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Certificates and identities sent as declarative configurations would probably not be installed or updated. (inferred)
- The management server would probably not get an updated managed certificate list. (inferred)

## Why it gets busy

- Device management processes certificate or identity configurations, or collects the certificate list for a status report. ([reported](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/))

**Normal or not?** It can start with no certificate to install: in a published macOS Sequoia log it found no certificate or identity configurations in device scope and finished processing.

## What it can reach

- **Entitlements:** 6, among them credentials and keys (3). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.sik.access`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Other:** `com.apple.application-identifier`, `com.apple.private.remotemanagement.subscriber`, `com.apple.usermanagerd.persona.background`

</details>

## Management profile keys

- `com.apple.configuration.security.certificate`: Declarative configuration, not a classic profile payload, that installs a certificate from a referenced credential asset, from macOS 14. ([source](https://developer.apple.com/documentation/devicemanagement/securitycertificate.md))
- `com.apple.configuration.security.identity`: Declarative configuration, not a classic profile payload, that installs a certificate identity from a referenced credential asset, from macOS 14. ([source](https://developer.apple.com/documentation/devicemanagement/securityidentity.md))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Reading DDM logging on macOS Sequoia](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/) (Der Flounder, 2025-08-19): Long real log excerpt showing this process and other subscribers at work.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss SecuritySubscriber

Seen it use too much CPU, or know what is missing here? [Open an issue about SecuritySubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SecuritySubscriber%3A%20&process=SecuritySubscriber) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SecuritySubscriber%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/securitysubscriber.md)
