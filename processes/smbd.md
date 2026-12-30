---
name: "smbd"
summary: "Apple's SMB file server, which gives other computers access to folders this Mac shares through File Sharing."
summary_basis: documented
path: "/usr/sbin/smbd"
kind: daemon
launchd_labels: ["com.apple.smbd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# smbd

Apple's SMB file server, which gives other computers access to folders this Mac shares through File Sharing.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | File Sharing in System Settings \> General \> Sharing, Shared folders opened from Windows PCs and other Macs, Shared folder used as a Time Machine backup destination |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about smbd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22smbd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=smbd%3A%20&process=smbd) |

## What it does

launchd normally starts it as root; connecting from this Mac to another server uses separate client components. Cisco Talos describes it as proprietary Apple code, not Samba, so advice about Samba's smbd on Linux or a NAS often does not apply.

**History.** The man page says smbd first appeared in Mac OS X 10.7. Cisco Talos says Apple wrote its own server, SmbX, after a Samba license change made Samba unsuitable for OS X.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.smbd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/smbd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Other computers cannot open this Mac's shared folders over SMB. (inferred)
- Other Macs probably cannot back up to this Mac with Time Machine. ([inferred](https://support.apple.com/guide/mac-help/set-up-file-sharing-on-mac-mh17131/mac))

**Supported way to turn it off.** System Settings \> General \> Sharing \> File Sharing

## Why it gets busy

- Other computers read, write or list files in shared folders. (inferred)
- Another Mac may be backing up to a shared Time Machine folder on this Mac. ([inferred](https://support.apple.com/guide/mac-help/set-up-file-sharing-on-mac-mh17131/mac))

## What you can do

- If you do not share files from this Mac, turn off File Sharing in System Settings \> General \> Sharing. **Risk:** Other computers lose access to this Mac's shared folders, and other Macs' backups to them will fail. ([documented](https://support.apple.com/guide/mac-help/set-up-file-sharing-on-mac-mh17131/mac))
- In File Sharing, click the Info button, remove shared folders you do not need, and limit users for the rest. **Risk:** People and devices relying on a removed folder or account lose access. ([documented](https://support.apple.com/guide/mac-help/set-up-file-sharing-on-mac-mh17131/mac))
- To make smbd re-read its configuration, send it SIGHUP, as its man page describes. **Risk:** Needs administrator rights; the man page does not state the effect on open connections. (documented)

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.
- **Mach services:** `com.apple.smbd`.
- **Listening sockets:** `direct`.
- **Network:** Accepts incoming SMB connections, normally on TCP port 445. The -ports option can change the port, typically only for debugging.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.private.security.clear-library-validation`, `com.apple.private.vfs.disallow-rw-for-o-evtonly`, `com.apple.private.vfs.file-leases`, `com.apple.private.vfs.filesec-access`

</details>

## Files

- `/Library/Preferences/SystemConfiguration/com.apple.smb.server.plist`: Main SMB configuration, updated by system services; the man page says not to edit it by hand.
- `/System/Library/LaunchDaemons/com.apple.smbd.plist`: The service's launchd job file.

## Management profile keys

- `allowFileSharingModification`: Restrictions payload (com.apple.applicationaccess), macOS 14 and later. If false, users cannot change the File Sharing setting. It does not itself turn File Sharing off. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.smbd` (daemon): `/System/Library/LaunchDaemons/com.apple.smbd.plist`

## Security history

- [CVE-2025-24260](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: An attacker in a privileged position may be able to perform a denial-of-service. Apple names the component smbx, not this process.
- [CVE-2021-30712](https://support.apple.com/103131), fixed in macOS Big Sur 11.4: A remote attacker may be able to cause unexpected application termination or arbitrary code execution. Apple names the component smbx, not this process.
- [CVE-2021-30717](https://support.apple.com/103131), fixed in macOS Big Sur 11.4: An attacker in a privileged network position may be able to execute arbitrary code. Apple names the component smbx, not this process.
- [CVE-2021-30721](https://support.apple.com/103131), fixed in macOS Big Sur 11.4: An attacker in a privileged network position may be able to leak sensitive user information. Apple names the component smbx, not this process.
- [CVE-2021-30722](https://support.apple.com/103131), fixed in macOS Big Sur 11.4: An attacker in a privileged network position may be able to leak sensitive user information. Apple names the component smbx, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Vulnerability Spotlight: A deep dive into macOS SMB server](https://blog.talosintelligence.com/vuln-spotlight-smb-mac-deep-dive/) (Cisco Talos, 2021-06-02): Explains how Apple's SMB server is built and lists seven flaws found in it.

## Not known yet

- Result of removing it
- How to tell normal work from a problem

## Discuss smbd

Seen it use too much CPU, or know what is missing here? [Open an issue about smbd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=smbd%3A%20&process=smbd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22smbd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/smbd.md)
