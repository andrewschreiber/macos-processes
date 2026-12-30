---
name: "kcm"
summary: "Holds users' Kerberos tickets in memory, so apps can sign in to network services without asking for a password each time."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/Heimdal.framework/Helpers/kcm"
kind: daemon
launchd_labels: ["com.apple.Kerberos.kcm"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# kcm

Holds users' Kerberos tickets in memory, so apps can sign in to network services without asking for a password each time.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/kcm)

## Normal or not?

The klist command should answer promptly. In a 2021 Mojave bug, users reported that it hung on Macs bound to Active Directory.

## What you can do

- Only for macOS 10.14 Mojave with Kerberos hangs after Security Update 2021-004: install Security Update 2021-005, which an admin on the Jamf forum reported seemed to fix the hang. **Risk:** One user's report. Afterward, check any files in /etc/pam.d that you edited as a workaround. ([community.jamf.com](https://community.jamf.com/general-discussions-2/kerberos-sso-hanging-with-mojave-security-update-2021-004-24070), reported)

## Is kcm a virus?

The genuine kcm is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.kcm"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/Heimdal.framework/Helpers/kcm`.

## Can I disable kcm?

- Programs that use the default Kerberos cache would probably not find or store tickets, so Kerberos single sign-on would fail. ([web.mit.edu](https://web.mit.edu/kerberos/krb5-1.22/doc/basic/ccache_def.html), inferred)
- In the 2021 Mojave bug, programs that contacted an unresponsive kcm hung. ([forums.macrumors.com](https://forums.macrumors.com/threads/mojave-security-update-2021-004.2297615), reported, not rechecked)

## What does kcm do?

This credential cache daemon of Heimdal, the Kerberos software built into macOS, runs as root and is reached through the Mach service org.h5l.kcm. It checks the user ID on each operation to decide who may use a ticket.

**Starts.** On demand.

**Connected with.** Kerberos single sign-on, Active Directory accounts on a Mac, Ticket Viewer, klist and kinit commands.

**History.** MIT's Kerberos documentation says macOS 10.7 and later include a KCM daemon.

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
- **Mach services:** `org.h5l.kcm`.
- **Network:** Local programs reach it over a Mach service, not the network. The man page says it renews tickets, which would involve the organization's Kerberos server (KDC).

## Files

- `/etc/krb5.conf`: Kerberos configuration file, where the man page says to set KCM as the default cache. It may not exist on every Mac.

## launchd jobs

- `com.apple.Kerberos.kcm` (daemon): `/System/Library/LaunchDaemons/com.apple.Kerberos.kcm.plist`

## Security history

- [CVE-2021-30683](https://support.apple.com/en-us/103131), fixed in macOS Big Sur 11.4: A malicious application could execute arbitrary code leading to compromise of user information. Apple names the component Heimdal, not this process.
- [CVE-2021-30710](https://support.apple.com/en-us/103131), fixed in macOS Big Sur 11.4: A malicious application may cause a denial of service or potentially disclose memory contents. Apple names the component Heimdal, not this process.
- [CVE-2021-30697](https://support.apple.com/en-us/103131), fixed in macOS Big Sur 11.4: A local user may be able to leak sensitive user information. Apple names the component Heimdal, not this process.

## Discussion elsewhere

1. [Mojave Security Update 2021-004](https://forums.macrumors.com/threads/mojave-security-update-2021-004.2297615) (MacRumors Forums, 2021): Users trace the Mojave hangs to kcm and compare workarounds.

## What is missing

Why it gets busy, a supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about kcm](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kcm%3A%20&process=kcm) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kcm%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
