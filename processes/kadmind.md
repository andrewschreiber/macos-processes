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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Kerberos server administration, kadmin command |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about kadmind](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kadmind%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kadmind%3A%20&process=kadmind) |

## What it does

Part of Heimdal, the Kerberos implementation in macOS, it should run only on a realm's master server, not on slaves, per the man page. A separate daemon, kpasswdd, handles the Kerberos password changing protocol.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.kadmind"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/Heimdal.framework/Helpers/kadmind`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Remote changes to this Mac's Kerberos database, such as adding or modifying principals with kadmin, would fail. (inferred)

## Why it gets busy

- Incoming administration requests. As a daemon it forks a process for each new connection. ([documented](https://man.netbsd.org/kadmind.8))

**Normal or not?** In Apple's published source, launchd keeps it running only while /Library/Preferences/edu.mit.Kerberos.kadmind.launchd exists, so a Mac without that file would not normally run it. This was not checked on macOS 27.3.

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

Most useful first, by focus, evidence, resolution and how recent it is.

1. [kadmind.sb](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/packages/mac/kadmind.sb) (GitHub (apple-oss-distributions)): Apple's sandbox profile: the files, services and ports kadmind may use, for comparing with telemetry.
2. [kadmind.c](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/kadmin/kadmind.c) (GitHub (apple-oss-distributions)): Server source code, including port selection and sandbox entry.
3. [com.apple.Kerberos.kadmind.plist](https://github.com/apple-oss-distributions/Heimdal/blob/main/packages/mac/com.apple.Kerberos.kadmind.plist) (GitHub (apple-oss-distributions)): Apple's launchd job, with the file condition.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Fixes specific to this process

## Discuss kadmind

Seen it use too much CPU, or know what is missing here? [Open an issue about kadmind](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kadmind%3A%20&process=kadmind) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kadmind%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/kadmind.md)
