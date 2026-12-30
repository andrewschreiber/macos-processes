---
name: "digest-service"
summary: "Server-side helper for digest protocols in the GSS-API suite that checks NTLM logins to services on this Mac."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/Heimdal.framework/Helpers/digest-service"
kind: daemon
launchd_labels: ["com.apple.Kerberos.digest-service"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# digest-service

Server-side helper for digest protocols in the GSS-API suite that checks NTLM logins to services on this Mac.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | NTLM logins to services on this Mac, Open Directory accounts, Active Directory accounts |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26, 27) |
| Discuss | [GitHub issues about digest-service](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22digest-service%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=digest-service%3A%20&process=digest-service) |

## What it does

launchd runs it as root and offers it as the Mach service org.h5l.ntlm-service. Apple's published source, which may differ from the build in macOS 27.3, tries a Windows domain controller, Open Directory, the local Kerberos database (which refuses NTLMv1 and accepts NTLMv2 only if enabled), then guest access.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.digest-service"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/Heimdal.framework/Helpers/digest-service`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.4 to 2.5 MB (3 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Services on this Mac that use it would probably reject NTLM logins. Kerberos logins use a different path. (inferred)

## Why it gets busy

- Windows clients that repeatedly log in to a Mac server. Users reported a console flooded with digest-request messages between 2014 and 2016. ([reported](https://web.archive.org/web/20261119065357/https://discussions.apple.com/thread/6016250), not rechecked)

**Normal or not?** Apple's published source sets a 60 second idle timeout, so the process can come and go. One "od failed" line does not prove that the login failed, because other checks may follow.

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `org.h5l.ntlm-service`.
- **Network:** On a Mac joined to a Windows domain, Apple's published source can pass the login to a domain controller. Local clients use a Mach service.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.opendirectory.ntlm.session-key-access`

</details>

## launchd jobs

- `com.apple.Kerberos.digest-service` (daemon): `/System/Library/LaunchDaemons/com.apple.Kerberos.digest-service.plist`

## Security history

- [CVE-2026-112590](https://support.apple.com/en-us/150143), fixed in macOS 27.3: An app may be able to cause a denial-of-service. Apple names the Heimdal component, not this process. Apple names the component Heimdal, not this process.
- [CVE-2026-112518](https://support.apple.com/en-us/149521), fixed in macOS 27.2: An attacker in a privileged network position may be able to impersonate a Kerberos KDC. Apple names the Heimdal component, not this process. Apple names the component Heimdal, not this process.
- [CVE-2026-86943](https://support.apple.com/en-us/149521), fixed in macOS 27.2: A remote attacker may be able to cause a denial-of-service. Apple names the Heimdal component, not this process. Apple names the component Heimdal, not this process.
- [CVE-2026-112410](https://support.apple.com/en-us/149521), fixed in macOS 27.2: A remote attacker may cause an unexpected process termination. Apple names the Heimdal component, not this process. Apple names the component Heimdal, not this process.
- [CVE-2026-86868](https://support.apple.com/en-us/149035), fixed in macOS 27: An attacker may be able to impersonate other users. Apple names the Heimdal component, not this process. Apple names the component Heimdal, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [digest-service.c in Apple's Heimdal source](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/kdc/digest-service.c) (GitHub (apple-oss-distributions)): Apple's source code, with the order of login checks and the meaning of each log message.
2. [digest-service spamming console with digest-request errors](https://web.archive.org/web/20261119065357/https://discussions.apple.com/thread/6016250) (Apple Community, 2014, archived copy): Logs from an OS X 10.9 server with Windows clients. No confirmed fix found.

## Not known yet

- A supported way to turn it off
- Fixes specific to this process
- Its files on disk

## Discuss digest-service

Seen it use too much CPU, or know what is missing here? [Open an issue about digest-service](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=digest-service%3A%20&process=digest-service) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22digest-service%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/digest-service.md)
