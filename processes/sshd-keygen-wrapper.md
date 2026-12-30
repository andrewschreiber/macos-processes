---
name: "sshd-keygen-wrapper"
summary: "Starts the SSH server for Remote Login, creating any missing host keys before handing over to sshd."
summary_basis: documented
path: "/usr/libexec/sshd-keygen-wrapper"
kind: daemon
launchd_labels: ["com.openssh.sshd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# sshd-keygen-wrapper

Starts the SSH server for Remote Login, creating any missing host keys before handing over to sshd.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Remote Login (System Settings \> General \> Sharing), SSH and SFTP access to this Mac, Full Disk Access list in Privacy & Security, Unlocking FileVault over SSH after a restart |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about sshd-keygen-wrapper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sshd-keygen-wrapper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sshd-keygen-wrapper%3A%20&process=sshd-keygen-wrapper) |

## What it does

Apple's source shows that it replaces itself with sshd and stores encrypted copies of the host keys on the Preboot volume. In the base system, before the data volume is unlocked, it starts sshd with those keys and a banner that says the system is locked.

**History.** Its man page in Apple's source is dated April 14, 2017. Its Full Disk Access entry drew attention in macOS 10.14 Mojave. macOS 26 added FileVault unlock over SSH, which the current source supports.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.sshd-keygen-wrapper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/sshd-keygen-wrapper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 9 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Incoming SSH and SFTP connections, because the launchd job starts sshd only through this wrapper. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/main/com.openssh.sshd.plist))
- Unlocking FileVault over SSH after a restart, on Apple silicon with macOS 26 or later and Remote Login on. ([documented](https://support.apple.com/guide/security/sec8447f5049/web))
- Creation of missing SSH host keys. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/main/sshd-keygen-wrapper.8))

**Supported way to turn it off.** System Settings \> General \> Sharing \> Remote Login

## Why it gets busy

- An SSH or SFTP client connects. The launchd job is socket activated, inetd style, with a limit of 42 instances. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/main/com.openssh.sshd.plist))
- It runs ssh-keygen once for each missing host key type. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/main/sshd-keygen-wrapper/HostKeyManager.swift))

**Normal or not?** It is expected in the Full Disk Access list if Remote Login has been turned on. Mac admins also report it as the parent process of SSH sessions.

## What you can do

- If scripts run over SSH cannot read protected files, turn on "Allow full disk access for remote users" under System Settings \> General \> Sharing \> Remote Login. **Risk:** Anyone who can log in over SSH can then reach protected data. ([documented](https://support.apple.com/guide/mac-help/allow-a-remote-computer-to-access-your-mac-mchlp1066/mac))
- If it cannot be granted Full Disk Access on macOS 26.1, update to macOS 26.3 or later. A tester reported the problem resolved in 26.3 beta 1. **Risk:** System update; the report covers the beta, not the final release. ([reported](https://developer.apple.com/forums/thread/806187?page=2))
- To keep SSH sessions away from protected data, untick the entry in the Full Disk Access list, but do not remove it. **Risk:** Remote scripts and management tools that need protected files will fail. Tested on macOS 10.14 and repeated in 2020, so check it on your version. ([reported](https://eclecticlight.co/2020/08/20/the-vulnerability-in-remote-login-ssh-persists/amp/))

## What it can reach

- **Entitlements:** 2, among them protected system storage (1), credentials and keys (1). They show what it may do, not what it does.
- **Listening sockets:** `Listeners`.
- **Network:** launchd listens on the ssh service port and advertises ssh and sftp-ssh over Bonjour; sshd serves the connection. The Apple source files read for this entry show no outgoing connections by the wrapper.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.ssh`

**Credentials and keys:** `com.apple.keystore.class.wku`

</details>

## Files

- `/etc/ssh/ssh_host_*_key and ssh_host_*_key.pub`: Private and public ECDSA, Ed25519 and RSA host keys. A key is created only if the private key file does not exist. ([source](https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/main/sshd-keygen-wrapper/HostKeyManager.swift))
- `/System/Volumes/Preboot/<volume group UUID>/var/db/sshd`: Public host keys, encrypted private keys (.enc and .refkey), and sshd-fvunlock.plist. ([source](https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/main/sshd-keygen-wrapper/SSHDWrapper.swift))
- `/var/run/banner`: Login banner, written only in the base system, that says the system is locked and how to unlock it. ([source](https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/main/sshd-keygen-wrapper/SSHDWrapper.swift))

## Management profile keys

- `com.apple.TCC.configuration-profile-policy: SystemPolicyAllFiles`: SystemPolicyAllFiles: Allows the named program access to all protected files, including system administration files. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.TCC.configuration-profile-policy.yaml))

## launchd jobs

- `com.openssh.sshd` (daemon): `/System/Library/LaunchDaemons/ssh.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [sshd-keygen-wrapper permissions problem](https://developer.apple.com/forums/thread/806187?page=2) (Apple Developer Forums, 2025-11): Full Disk Access failure on macOS 26.1, with a reply from Apple developer support and the reported fix.
2. [Who put that in my Full Disk Access list? ssh and Mojave's privacy protection](https://eclecticlight.co/2018/11/12/who-put-that-in-my-full-disk-access-list-ssh-and-mojaves-privacy-protection) (The Eclectic Light Company, 2018-11-12): Mojave tests of unticking the entry versus removing it.
3. [OpenSSH/sshd-keygen-wrapper](https://github.com/apple-oss-distributions/OpenSSH/tree/main/sshd-keygen-wrapper) (GitHub (Apple OSS Distributions)): Apple's Swift source for the wrapper.
4. [The vulnerability in Remote Login (ssh) persists](https://eclecticlight.co/2020/08/20/the-vulnerability-in-remote-login-ssh-persists/amp/) (The Eclectic Light Company, 2020-08-20): Background for defenders on SSH and privacy protection, with two mitigations.
5. [Jamf PPPC Catalina](https://community.jamf.com/general-discussions-2/jamf-pppc-catalina-4226) (Jamf Nation Community, 2019-10-11): A Jamf employee on why remote management sessions depend on this process and its Full Disk Access.

## Not known yet

- Result of removing it

## Discuss sshd-keygen-wrapper

Seen it use too much CPU, or know what is missing here? [Open an issue about sshd-keygen-wrapper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sshd-keygen-wrapper%3A%20&process=sshd-keygen-wrapper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sshd-keygen-wrapper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sshd-keygen-wrapper.md)
