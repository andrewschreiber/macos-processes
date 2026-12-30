---
name: "kadmind"
summary: "The Kerberos administration server. It handles requests to change the Kerberos database, such as adding accounts, if permissions allow."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/Heimdal.framework/Helpers/kadmind"
kind: daemon
launchd_labels: ["com.apple.Kerberos.kadmind"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# kadmind

The Kerberos administration server. It handles requests to change the Kerberos database, such as adding accounts, if permissions allow.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/kadmind)

## Why it gets busy

- Incoming administration requests. As a daemon it forks a process for each new connection. ([man.netbsd.org](https://man.netbsd.org/kadmind.8), documented)

**Normal or not?** In Apple's published source, launchd keeps it running only while /Library/Preferences/edu.mit.Kerberos.kadmind.launchd exists, so a Mac without that file would not normally run it. This was not checked on macOS 27.3.

## Is kadmind a virus?

The genuine kadmind is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.kadmind"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/Heimdal.framework/Helpers/kadmind`.

## Can I disable kadmind?

- Remote changes to this Mac's Kerberos database, such as adding or modifying principals with kadmin, would fail. (inferred)

## What does kadmind do?

Part of Heimdal, the Kerberos implementation in macOS, it should run only on a realm's master server, not on slaves, per the man page. A separate daemon, kpasswdd, handles the Kerberos password changing protocol.

**Starts.** Restarted under conditions.

**Connected with.** Kerberos server administration, kadmin command.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Network:** Listens on port 749 by default; the --ports option can add others. Apple's published sandbox profile allows inbound traffic on port 749 and outbound TCP and UDP.

## Files

- `/var/heimdal/kadmind.acl`: Access control file named in the man page. It lists which principals may do which operations. ([source](https://man.netbsd.org/kadmind.8))
- `/Library/Preferences/edu.mit.Kerberos.kadmind.launchd`: Apple's published launchd job keeps kadmind alive while this file exists. ([source](https://github.com/apple-oss-distributions/Heimdal/blob/main/packages/mac/com.apple.Kerberos.kadmind.plist))
- `/private/var/db/krb5kdc`: Kerberos database folder. Apple's published sandbox profile lets kadmind write here. ([source](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/packages/mac/kadmind.sb))

## launchd jobs

- `com.apple.Kerberos.kadmind` (daemon): `/System/Library/LaunchDaemons/com.apple.Kerberos.kadmind.plist`

## Security history

- [CVE-2021-30697](https://support.apple.com/en-us/HT212529), fixed in macOS Big Sur 11.4: A local user may be able to leak sensitive user information. Apple names the component Heimdal, not this process.
- [CVE-2021-30710](https://support.apple.com/en-us/HT212529), fixed in macOS Big Sur 11.4: A malicious application may cause a denial of service or potentially disclose memory contents. Apple names the component Heimdal, not this process.
- [CVE-2021-30683](https://support.apple.com/en-us/HT212529), fixed in macOS Big Sur 11.4: A malicious application could execute arbitrary code leading to compromise of user information. Apple names the component Heimdal, not this process.

## Discussion elsewhere

1. [kadmind.sb](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/packages/mac/kadmind.sb) (GitHub (apple-oss-distributions)): Apple's sandbox profile: the files, services and ports kadmind may use, for comparing with telemetry.
2. [kadmind.c](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/kadmin/kadmind.c) (GitHub (apple-oss-distributions)): Server source code, including port selection and sandbox entry.
3. [com.apple.Kerberos.kadmind.plist](https://github.com/apple-oss-distributions/Heimdal/blob/main/packages/mac/com.apple.Kerberos.kadmind.plist) (GitHub (apple-oss-distributions)): Apple's launchd job, with the file condition.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about kadmind](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kadmind%3A%20&process=kadmind) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kadmind%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
