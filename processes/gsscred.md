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

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/gsscred)

## Why it gets busy

- Credential renewal, every 2 hours by default. ([keith.github.io](https://keith.github.io/xcode-man-pages/GSSCred.8.html), documented)
- Apps that query, create or delete credentials. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/lib/heimcred/gsscred.m), documented)

**Normal or not?** More than one process can be normal, as Apple's published launchd job allows multiple instances. In the published source, a helper instance exits when its connection closes, and a new one starts later.

## What you can do

- If a user cannot see their tickets from another session, run: sudo defaults write /Library/Preferences/com.apple.Heimdal.GSSCred use-uid-matching -bool true **Risk:** Weakens session separation: every session of that user can then use the credentials. ([keith.github.io](https://keith.github.io/xcode-man-pages/GSSCred.8.html), documented)
- To change the renewal interval, run this with your own number of seconds: sudo defaults write /Library/Preferences/com.apple.Heimdal.GSSCred renew-interval -int 7200 **Risk:** Shorter probably means more Kerberos server requests; longer than the ticket lifetime could let tickets expire. ([keith.github.io](https://keith.github.io/xcode-man-pages/GSSCred.8.html), documented)

## Is GSSCred a virus?

The genuine GSSCred is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.GSSCred"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/GSS.framework/Helpers/GSSCred`.

## Can I disable GSSCred?

- Apps and commands that use the system credential store would probably not find, save or renew Kerberos tickets. (inferred)
- Single sign-on to company websites and file servers using those tickets would probably fail or ask for a password. (inferred)

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does GSSCred do?

Part of Apple's version of Heimdal, a Kerberos implementation, it also handles NTLM and SCRAM credentials in Apple's published source. By default, access follows the audit session, so a sudo session can use the same credentials, and a login session's credentials are removed when it ends.

**Starts.** On demand.

**Connected with.** Kerberos tickets (kinit, klist, kdestroy), Ticket Viewer, Kerberos Single Sign-on extension, Apps that sign in through GSS.framework.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2 to 2.2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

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

1. [Heimdal lib/heimcred/server.m](https://raw.githubusercontent.com/apple-oss-distributions/Heimdal/main/lib/heimcred/server.m) (GitHub (apple-oss-distributions)): Apple's daemon source, showing its sandbox, preferences, credential types and session cleanup.

## What is missing

A supported way to turn it off.

Do you know more, or did you see it misbehave? [Open an issue about GSSCred](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=GSSCred%3A%20&process=GSSCred) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22GSSCred%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
