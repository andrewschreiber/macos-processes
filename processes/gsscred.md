---
name: "GSSCred"
summary: "Stores, renews and controls session access to the sign-in credentials that apps use through GSS-API, such as Kerberos tickets."
summary_basis: documented
path: "/System/Library/Frameworks/GSS.framework/Helpers/GSSCred"
kind: daemon
launchd_labels: ["com.apple.GSSCred"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# GSSCred

Stores, renews and controls session access to the sign-in credentials that apps use through GSS-API, such as Kerberos tickets.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Kerberos tickets (kinit, klist, kdestroy), Ticket Viewer, Kerberos Single Sign-on extension, Apps that sign in through GSS.framework |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about GSSCred](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22GSSCred%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=GSSCred%3A%20&process=GSSCred) |

## What it does

Part of Apple's version of Heimdal, a Kerberos implementation, it also handles NTLM and SCRAM credentials in Apple's published source. By default, access follows the audit session, so a sudo session can use the same credentials, and a login session's credentials are removed when it ends.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.GSSCred"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/GSS.framework/Helpers/GSSCred`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2 to 2.2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Apps and commands that use the system credential store would probably not find, save or renew Kerberos tickets. (inferred)
- Single sign-on to company websites and file servers using those tickets would probably fail or ask for a password. (inferred)

## Why it gets busy

- Credential renewal, every 2 hours by default. ([documented](https://keith.github.io/xcode-man-pages/GSSCred.8.html))
- Apps that query, create or delete credentials. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/lib/heimcred/gsscred.m))

**Normal or not?** More than one process can be normal, as Apple's published launchd job allows multiple instances. In the published source, a helper instance exits when its connection closes, and a new one starts later.

## What you can do

- If a user cannot see their tickets from another session, run: sudo defaults write /Library/Preferences/com.apple.Heimdal.GSSCred use-uid-matching -bool true **Risk:** Weakens session separation: every session of that user can then use the credentials. ([documented](https://keith.github.io/xcode-man-pages/GSSCred.8.html))
- To change the renewal interval, run this with your own number of seconds: sudo defaults write /Library/Preferences/com.apple.Heimdal.GSSCred renew-interval -int 7200 **Risk:** Shorter probably means more Kerberos server requests; longer than the ticket lifetime could let tickets expire. ([documented](https://keith.github.io/xcode-man-pages/GSSCred.8.html))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.GSSCred`.
- **Network:** In Apple's published source, its helper code contacts the realm's Kerberos server (KDC) to get and renew tickets.

## Files

- `/var/db/heim-credential-store.archive`: Sensitive credential store archive, as named in Apple's published source. Not confirmed on macOS 27.3. ([source](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/lib/heimcred/server.m))
- `/Library/Preferences/com.apple.Heimdal.GSSCred.plist`: Holds use-uid-matching and renew-interval, if an admin has set them. ([source](https://keith.github.io/xcode-man-pages/GSSCred.8.html))

## launchd jobs

- `com.apple.GSSCred` (daemon): `/System/Library/LaunchDaemons/com.apple.GSSCred.plist`

## Security history

- [CVE-2018-4331](https://support.apple.com/en-us/HT209139), fixed in macOS Mojave 10.14: An application may be able to execute arbitrary code with system privileges. Apple names the component Heimdal, not this process.
- [CVE-2018-4332](https://support.apple.com/en-us/HT209139), fixed in macOS Mojave 10.14: An application may be able to execute arbitrary code with system privileges. Apple names the component Heimdal, not this process.
- [CVE-2018-4343](https://support.apple.com/en-us/HT209139), fixed in macOS Mojave 10.14: An application may be able to execute arbitrary code with system privileges. Apple names the component Heimdal, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Heimdal lib/heimcred/server.m](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/lib/heimcred/server.m) (GitHub (apple-oss-distributions)): Apple's daemon source, showing its sandbox, preferences, credential types and session cleanup.

## Not known yet

- A supported way to turn it off

## Discuss GSSCred

Seen it use too much CPU, or know what is missing here? [Open an issue about GSSCred](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=GSSCred%3A%20&process=GSSCred) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22GSSCred%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/gsscred.md)
