---
name: "kdc"
summary: "Runs the Mac's built-in Kerberos server, issuing tickets that let other devices sign in to its shared services."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/Heimdal.framework/Helpers/kdc"
kind: daemon
launchd_labels: ["com.apple.Kerberos.kdc"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# kdc

Runs the Mac's built-in Kerberos server, issuing tickets that let other devices sign in to its shared services.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | File Sharing (SMB), Screen Sharing, Kerberos single sign-on |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about kdc](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kdc%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kdc%3A%20&process=kdc) |

## What it does

The Key Distribution Center serves the Local KDC (LKDC), a realm unique to this Mac and separate from any company Kerberos or Active Directory realm. It is Apple's build of the open source Heimdal KDC, and in Apple's published source its launchd job is kept alive when the AFP file server, SMB or screen sharing job is enabled.

**History.** Apple's lkdc(5) manual page says the Local KDC was created for authentication in Back to My Mac, a MobileMe feature. An Apple Training Series book says it was new in Mac OS X 10.5.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.kdc"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/Heimdal.framework/Helpers/kdc`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Kerberos sign-in to this Mac's SMB shares with a local account. ([reported](https://dev.to/tmlr/mounting-a-macs-smb-share-from-linux-without-gutting-the-macs-security-4ih5))
- Probably Kerberos sign-in for Screen Sharing. ([inferred](https://support.apple.com/en-us/103229))

**Supported way to turn it off.** No switch of its own; it is tied to File Sharing and Screen Sharing in System Settings \> General \> Sharing.

## Why it gets busy

- Another device requests Kerberos tickets to sign in to a shared service on this Mac. (inferred)

**Normal or not?** A listener on port 88 fits this process: Apple lists TCP 88 for Kerberos, including Screen Sharing authentication.

## What you can do

- If you share nothing from this Mac, turn off File Sharing and Screen Sharing in System Settings \> General \> Sharing. Apple's published launchd job suggests kdc may then stop; check whether port 88 is still open. **Risk:** Other devices lose access to shared folders and screen control; on a remote Mac, possibly your only way in. ([inferred](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/packages/mac/com.apple.Kerberos.kdc.plist))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `org.h5l.kdc`.
- **Network:** Accepts Kerberos requests on port 88, TCP and UDP, from devices that sign in to this Mac. Its published sandbox profile also allows outbound connections.

## Files

- `/private/var/db/krb5kdc`: KDC data folder; the published sandbox profile lets kdc read it. ([source](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/packages/mac/kdc.sb))
- `/private/var/log/krb5kdc/kdc.log`: Log file; the published sandbox profile lets kdc write it. ([source](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/packages/mac/kdc.sb))
- `/Library/Preferences/com.apple.Kerberos.plist`: Kerberos preferences that the published sandbox profile lets kdc read. ([source](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/packages/mac/kdc.sb))
- `/var/heimdal/kdc.conf`: Default config file per the kdc man page; it may not exist.

## launchd jobs

- `com.apple.Kerberos.kdc` (daemon): `/System/Library/LaunchDaemons/com.apple.Kerberos.kdc.plist`

## Security history

- [CVE-2021-30697](https://support.apple.com/103131), fixed in macOS Big Sur 11.4: A local user may be able to leak sensitive user information. The entry names Heimdal, not kdc itself. Apple names the component Heimdal, not this process.
- [CVE-2021-30710](https://support.apple.com/103131), fixed in macOS Big Sur 11.4: A malicious application may cause a denial of service or potentially disclose memory contents. The entry names Heimdal, not kdc itself. Apple names the component Heimdal, not this process.
- [CVE-2021-30683](https://support.apple.com/103131), fixed in macOS Big Sur 11.4: A malicious application could execute arbitrary code leading to compromise of user information. The entry names Heimdal, not kdc itself. Apple names the component Heimdal, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Mounting a Mac's SMB share from Linux without gutting the Mac's security](https://dev.to/tmlr/mounting-a-macs-smb-share-from-linux-without-gutting-the-macs-security-4ih5) (DEV Community, 2026-07-08): How a Linux client can use the Mac's Local KDC for SMB sign-in.
2. [lkdc(5) manual page source](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/packages/mac/lkdc.5) (Apple open source on GitHub): Apple's explanation of the Local KDC, Bonjour realm lookup and sign-in when the KDC is not directly reachable.
3. [Disable and Enable kdc on Mac OS X](https://gist.github.com/zhiguangwang/98e58c7b696e2d120bff9e8b57dc1e20) (GitHub Gist, 2025-02-26): One user's launchctl workaround for the port 88 listener. It does not say what stops working.

## Not known yet

- Result of removing it

## Discuss kdc

Seen it use too much CPU, or know what is missing here? [Open an issue about kdc](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kdc%3A%20&process=kdc) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kdc%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/kdc.md)
