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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Kerberos single sign-on, Active Directory accounts on a Mac, Ticket Viewer, klist and kinit commands |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about kcm](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kcm%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kcm%3A%20&process=kcm) |

## What it does

This credential cache daemon of Heimdal, the Kerberos software built into macOS, runs as root and is reached through the Mach service org.h5l.kcm. It checks the user ID on each operation to decide who may use a ticket.

**History.** MIT's Kerberos documentation says macOS 10.7 and later include a KCM daemon.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.kcm"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/Heimdal.framework/Helpers/kcm`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Programs that use the default Kerberos cache would probably not find or store tickets, so Kerberos single sign-on would fail. ([inferred](https://web.mit.edu/kerberos/krb5-1.22/doc/basic/ccache_def.html))
- In the 2021 Mojave bug, programs that contacted an unresponsive kcm hung. ([reported](https://forums.macrumors.com/threads/mojave-security-update-2021-004.2297615), not rechecked)

## Why it gets busy

**Normal or not?** The klist command should answer promptly. In a 2021 Mojave bug, users reported that it hung on Macs bound to Active Directory.

## What you can do

- Only for macOS 10.14 Mojave with Kerberos hangs after Security Update 2021-004: install Security Update 2021-005, which an admin on the Jamf forum reported seemed to fix the hang. **Risk:** One user's report. Afterward, check any files in /etc/pam.d that you edited as a workaround. ([reported](https://community.jamf.com/general-discussions-2/kerberos-sso-hanging-with-mojave-security-update-2021-004-24070))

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

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Mojave Security Update 2021-004](https://forums.macrumors.com/threads/mojave-security-update-2021-004.2297615) (MacRumors Forums, 2021): Users trace the Mojave hangs to kcm and compare workarounds.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy

## Discuss kcm

Seen it use too much CPU, or know what is missing here? [Open an issue about kcm](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kcm%3A%20&process=kcm) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kcm%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/kcm.md)
