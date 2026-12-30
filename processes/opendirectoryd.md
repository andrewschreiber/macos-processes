---
name: "opendirectoryd"
summary: "Looks up macOS users, groups and passwords in the local account database or network directories such as Active Directory and LDAP."
summary_basis: documented
path: "/usr/libexec/opendirectoryd"
kind: daemon
launchd_labels: ["com.apple.opendirectoryd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# opendirectoryd

Looks up macOS users, groups and passwords in the local account database or network directories such as Active Directory and LDAP.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/opendirectoryd)

## Why is opendirectoryd using so much CPU?

- Software repeatedly looks up paths under /home, an automount point, so each lookup can wake automountd and then opendirectoryd. A reported trigger is a developer tool that adds a /home folder to PATH. ([github.com](https://github.com/kirodotdev/KiroCrew/issues/54888), reported)
- The Mac is bound to Active Directory and was updated to OS X 10.9.5, the only version Apple's archived article covers. ([support.apple.com](https://support.apple.com/en-us/101034), documented)
- A leftover launchd job from a badly removed app keeps restarting. One user linked this to an incomplete Avast removal in 2019. ([pandysong.github.io](https://pandysong.github.io/blog/post/highcpu_opendirectoryrd), reported)
- An app makes macOS try to read nonexistent paths. A Mozilla engineer said a 2017 case was likely due to how Firefox was built. ([bugzilla.mozilla.org](https://bugzilla.mozilla.org/show_bug.cgi?id=1383805), reported)

## What you can do

- Find the process that sends the requests with odutil show statistics. If detailed statistics are off, run odutil set statistics on, and turn them off afterward. **Risk:** Memory intensive; the man page says statistics should not normally be on. The setting survives a restart. ([leancrew.com](https://leancrew.com/all-this/man/man1/odutil.html), documented)
- If automountd is busy too, look for tools that add /home paths, such as /home/linuxbrew, to PATH. The reported fix is for the tool to omit them on macOS. **Risk:** A path built into a signed app may need a developer update. ([github.com](https://github.com/kirodotdev/KiroCrew/issues/54888), reported)
- On a Mac bound to Active Directory, open Directory Utility, then Search Policy, then Authentication. Remove the domain-specific entry and keep All Domains. Apple wrote this for OS X 10.9.5. **Risk:** Archived steps may not match newer macOS. Removing the wrong entry may block network account logins. ([support.apple.com](https://support.apple.com/en-us/101034), documented)
- For directory login or binding problems, run odutil set log debug, reproduce the problem, then run odutil set log default. **Risk:** Debug logs can be large, and the level survives a restart. ([support.apple.com](https://support.apple.com/en-us/HT202242), documented)

## Is opendirectoryd a virus?

The genuine opendirectoryd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.opendirectoryd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/opendirectoryd`.

## Can I disable opendirectoryd?

- Login and password checks would likely fail, because the login window uses the Open Directory authentication search node. ([developer.apple.com](https://developer.apple.com/library/watchos/documentation/Networking/Conceptual/Open_Directory/openDirectoryConcepts/openDirectoryConcepts.html), inferred)
- User identity and group membership lookups, which it resolves and caches, would probably fail. ([developer.apple.com](https://developer.apple.com/library/watchos/documentation/Networking/Conceptual/Open_Directory/openDirectoryConcepts/openDirectoryConcepts.html), inferred)
- A developer reports that ending it makes some macOS versions unresponsive, even for minutes, although launchd restarts it. ([developer.apple.com](https://developer.apple.com/forums/thread/787330), reported)

## What does opendirectoryd do?

It is the daemon behind Open Directory, and also handles mounts, managed settings and password changes. launchd runs it as root and keeps it alive on every Mac, even those not joined to a directory.

**Starts.** Kept running by launchd.

**Connected with.** Login window, Users & Groups in System Settings, Directory Utility, Active Directory and LDAP accounts, dscl, odutil and dsmemberutil commands.

**History.** It replaced DirectoryService. OS X 10.9 added native modules that run as separate processes and talk to it over XPC.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 12 MB |
| CPU time, idle desktop | 0.6 s in 30 minutes, 6.44 s in the first hour after startup |
| Wakeups, idle desktop | 96 in 30 minutes |
| Memory, login screen | 5.4 to 5.7 MB (4 runs) |
| CPU time, minimal VM image | 0.35 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 17, among them protected system storage (2), security controls (4), credentials and keys (5). They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.opendirectoryd.osWatchdog`, `com.apple.private.opendirectoryd.rpc`, `com.apple.system.DirectoryService.libinfo_v1`.
- **Network:** If a network directory is set up, it finds and contacts Active Directory or LDAP servers for account lookups and password checks. The local database needs no network.

<details><summary>All 17 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.storage.ExtensibleSSO`
- `com.apple.rootless.volume.iSCPreboot`

**Security controls**

- `com.apple.private.amfi.version-restriction`
- `com.apple.private.endpoint-security.submit.authentication.od`
- `com.apple.private.endpoint-security.submit.od`
- `com.apple.private.security.bootpolicy`

**Credentials and keys**

- `com.apple.keystore.domain.select`
- `com.apple.keystore.filevault`
- `com.apple.private.LocalAuthentication.User`
- `com.apple.private.LocalAuthentication.User.Domain.Select`
- `com.apple.private.applecredentialmanager.allow`

**Other**

- `com.apple.private.AuthorizationServices`
- `com.apple.private.CoreAuthentication.SPI`
- `com.apple.private.identitysvc`
- `com.apple.private.platformsso.agent`
- `com.apple.private.xpc.domain-extension`
- `com.apple.usermanagerd.persona.user.create`

</details>

## Files

- `/var/db/dslocal`: Plist data store for local directory nodes. ([source](https://developer.apple.com/library/watchos/documentation/Networking/Conceptual/Open_Directory/openDirectoryConcepts/openDirectoryConcepts.html))
- `/Library/Preferences/OpenDirectory/Configurations/`: Node configuration files that change over time. ([source](https://keith.github.io/xcode-man-pages/opendirectoryd.8.html))
- `/System/Library/OpenDirectory/`: Apple's modules, templates, mappings, schema and permissions. They should change only with macOS updates. ([source](https://keith.github.io/xcode-man-pages/opendirectoryd.8.html))
- `/var/log/opendirectoryd.log`: Log location from Apple's OS X Server article, not confirmed for current macOS. ([source](https://support.apple.com/en-us/HT202242))

## Management profile keys

- `com.apple.DirectoryService.managed: HostName`: Sets the Active Directory domain to join. ([source](https://support.apple.com/en-nz/guide/deployment/dep7c305274c/web))
- `com.apple.DirectoryService.managed: ADPreferredDCServer`: Prefers the named domain server. Needs ADPreferredDCServerFlag set to true. ([source](https://support.apple.com/en-nz/guide/deployment/dep7c305274c/web))
- `com.apple.DirectoryService.managed: ADAllowMultiDomainAuth`: Allows authentication from any domain in the forest. Needs ADAllowMultiDomainAuthFlag set to true. ([source](https://support.apple.com/en-nz/guide/deployment/dep7c305274c/web))

## launchd jobs

- `com.apple.opendirectoryd` (daemon): `/System/Library/LaunchDaemons/com.apple.opendirectoryd.plist`

## Security history

- [CVE-2017-13872](https://support.apple.com/en-mz/103471), fixed in Security Update 2017-001 for macOS High Sierra 10.13 and 10.13.1: An attacker may be able to bypass administrator authentication without supplying the administrator's password. Apple's page uses the opendirectoryd version to confirm that the fix is installed. Apple names the component Directory Utility, not this process.

## Discussion elsewhere

1. [macOS: Crew adds nonexistent /home/linuxbrew/.linuxbrew/bin to PATH, causing automountd/opendirectoryd storms](https://github.com/kirodotdev/KiroCrew/issues/54888) (GitHub, 2026-12-17): Traces high CPU to /home lookups with odutil and fs\_usage. A commenter reproduced the lookups on macOS 26.2.
2. [registering a new opendirectory module without restart](https://developer.apple.com/forums/thread/787330) (Apple Developer Forums, 2025-06): Apple engineer answers whether a new module can load without a restart, and advises against signals in production.
3. [If the opendirectoryd process CPU utilization is high after updating to OS X v10.9.5](https://support.apple.com/en-us/101034) (Apple Support, 2023-08-10): Apple's full, archived steps for the Active Directory search path on OS X 10.9.5.
4. [Daemon tests hit automountd and opendirectoryd on macOS](https://github.com/banditohq/bandito/issues/67) (GitHub, 2026-10-10): Compares CPU time before and after moving test files out of /home paths.
5. [\[macOS\]: Opendirectoryd hangs when Nightly is running.](https://bugzilla.mozilla.org/show_bug.cgi?id=1383805) (Mozilla Bugzilla, 2017): A Mozilla engineer links the hangs to reads of nonexistent paths, likely caused by how Firefox was built.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about opendirectoryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=opendirectoryd%3A%20&process=opendirectoryd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22opendirectoryd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
