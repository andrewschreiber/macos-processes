---
name: "gssd"
summary: "Gives the macOS kernel access to the Generic Security Services API for authenticated sessions, such as Kerberos sign-in for NFS mounts."
summary_basis: documented
path: "/usr/sbin/gssd"
kind: daemon
launchd_labels: ["com.apple.gssd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# gssd

Gives the macOS kernel access to the Generic Security Services API for authenticated sessions, such as Kerberos sign-in for NFS mounts.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/gssd)

## Why it gets busy

- The kernel needs a security context, for example to mount a Kerberos-protected share, so launchd starts gssd. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/gssd/main/gssd.c), documented)
- An NFS Kerberos negotiation fails or the server rejects a token. In older published kernel code, the client then calls gssd again with the next encryption type. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/xnu/xnu-4570.1.46/bsd/nfs/nfs_gss.c), documented)

**Normal or not?** It is normal for gssd to come and go. In Apple's published source, it exits after a default 30 seconds without requests, and launchd restarts it when needed.

## Is gssd a virus?

The genuine gssd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.gssd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/gssd`.

## Can I disable gssd?

- NFS mounts that use Kerberos cannot authenticate; in Apple's older published kernel code, a failed gssd call returns an authentication error. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/xnu/xnu-4570.1.46/bsd/nfs/nfs_gss.c), documented)

## What does gssd do?

The kernel sends gssd Mach messages, and gssd sets up or accepts security contexts, including each step of the Kerberos token exchange in Apple's published NFS client code. Apple's man page says users should not run it manually.

**Starts.** On demand.

**Connected with.** NFS network mounts that use Kerberos (sec=krb5), Kerberos sign-in.

**History.** The man page is dated June 29, 2006, and Apple's published source is copyrighted 2006-2017. A user log from Mac OS X 10.5 already shows the NFS client calling gssd.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 2, among them credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.gssd`.

<details><summary>All 2 entitlements</summary>

**Credentials and keys**

- `keychain-access-groups`

**Other**

- `Application-Group`

</details>

## launchd jobs

- `com.apple.gssd` (daemon): `/System/Library/LaunchDaemons/com.apple.gssd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [OS X Kerberized NFS is incompatible with Active Directory](https://www.cl.cam.ac.uk/~mgk25/osx-kerberos-nfs.html) (cl.cam.ac.uk): Explains the encryption type mismatch that broke Kerberos NFS in OS X 10.10 and 10.11, fixed in macOS 10.12.
2. [gssd.c, Apple's published source for gssd](https://raw.githubusercontent.com/apple-oss-distributions/gssd/main/gssd.c) (github.com): Shows the kernel calls gssd accepts, its idle exit, and its error logging.
3. [nfs\_gss.c, Apple's published kernel NFS source](https://raw.githubusercontent.com/apple-oss-distributions/xnu/xnu-4570.1.46/bsd/nfs/nfs_gss.c) (github.com): Shows how the kernel's NFS client calls gssd, retries, and reports failures.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about gssd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=gssd%3A%20&process=gssd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22gssd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
