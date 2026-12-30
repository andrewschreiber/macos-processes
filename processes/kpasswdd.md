---
name: "kpasswdd"
summary: "Kerberos 5 password changing server that writes network password change requests to the Kerberos database on a master KDC."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/Heimdal.framework/Helpers/kpasswdd"
kind: daemon
launchd_labels: ["com.apple.Kerberos.kpasswdd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# kpasswdd

Kerberos 5 password changing server that writes network password change requests to the Kerberos database on a master KDC.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Kerberos password changes, Kerberos KDC hosted on a Mac |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about kpasswdd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kpasswdd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kpasswdd%3A%20&process=kpasswdd) |

## What it does

It is part of Heimdal, the Kerberos implementation in macOS. A KDC (key distribution center) is the server that issues Kerberos tickets. The man page says kpasswdd should run only on the master KDC, because it changes the database directly. In the source that Apple publishes, the launchd job ties keeping it alive to the path /Library/Preferences/edu.mit.Kerberos.kadmind.launchd.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.kpasswdd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/Heimdal.framework/Helpers/kpasswdd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Clients of a KDC hosted on this Mac probably cannot change their Kerberos passwords through kpasswd. A Mac that is only a client of another KDC should not depend on it. (inferred)

## Why it gets busy

- Password change requests from Kerberos clients, each processed as it arrives. ([documented](https://keith.github.io/xcode-man-pages/kpasswdd.8.html))

**Normal or not?** The man page says it should run only on the master KDC. If it runs on a Mac that nobody set up as a Kerberos server, find out why.

## What it can reach

- **Entitlements:** none.
- **Network:** It listens for Kerberos clients on UDP port 464 (service kpasswd) by default, per the man page. Apple's published source also opens a TCP listener on that port.

## Files

- `/private/var/db/krb5kdc`: KDC data folder. The sandbox profile in Apple's published source lets kpasswdd write here. ([source](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/packages/mac/kpasswdd.sb))
- `/private/var/log/krb5kdc/kadmin.log`: Log file, writable under the same sandbox profile. ([source](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/packages/mac/kpasswdd.sb))
- `/Library/Preferences/edu.mit.Kerberos.kadmind.launchd`: In Apple's published source, the launchd job ties keeping the process alive to this path's state. ([source](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/packages/mac/com.apple.Kerberos.kpasswdd.plist))

## launchd jobs

- `com.apple.Kerberos.kpasswdd` (daemon): `/System/Library/LaunchDaemons/com.apple.Kerberos.kpasswdd.plist`

## Security history

- [CVE-2021-30697](https://support.apple.com/en-us/103131), fixed in macOS Big Sur 11.4: A local user may be able to leak sensitive user information. Apple names the component Heimdal, not this process.
- [CVE-2021-30710](https://support.apple.com/en-us/103131), fixed in macOS Big Sur 11.4: A malicious application may cause a denial of service or potentially disclose memory contents. Apple names the component Heimdal, not this process.
- [CVE-2021-30683](https://support.apple.com/en-us/103131), fixed in macOS Big Sur 11.4: A malicious application could execute arbitrary code leading to compromise of user information. Apple names the component Heimdal, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [kpasswdd.c in Apple's Heimdal source](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/kpasswd/kpasswdd.c) (GitHub (apple-oss-distributions)): Shows its log messages, such as client addresses and failed changes, and how it checks permission.
2. [kpasswdd.sb sandbox profile](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/packages/mac/kpasswdd.sb) (GitHub (apple-oss-distributions)): Lists the files, Mach services and network access the published profile allows, a useful baseline for defenders.
3. [com.apple.Kerberos.kpasswdd.plist](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/packages/mac/com.apple.Kerberos.kpasswdd.plist) (GitHub (apple-oss-distributions)): The launchd job as Apple publishes it, with the keep-alive path condition.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Fixes specific to this process

## Discuss kpasswdd

Seen it use too much CPU, or know what is missing here? [Open an issue about kpasswdd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kpasswdd%3A%20&process=kpasswdd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kpasswdd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/kpasswdd.md)
