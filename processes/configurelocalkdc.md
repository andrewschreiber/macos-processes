---
name: "configureLocalKDC"
summary: "Creates the Mac's Local KDC, a small built-in Kerberos server, and the service principals local sharing services use for sign-in."
summary_basis: documented
path: "/usr/libexec/configureLocalKDC"
kind: daemon
launchd_labels: ["com.apple.configureLocalKDC"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# configureLocalKDC

Creates the Mac's Local KDC, a small built-in Kerberos server, and the service principals local sharing services use for sign-in.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | File Sharing (SMB), Screen Sharing, Kerberos sign-in between Macs |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about configureLocalKDC](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22configureLocalKDC%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=configureLocalKDC%3A%20&process=configureLocalKDC) |

## What it does

The Local KDC (LKDC) handles Kerberos sign-in between Macs without a company directory server. launchd runs this script as root, and Apple's man page says it can be run multiple times.

**History.** The man page says it first appeared in Mac OS X 10.5. In November 2017 it became widely known as the repair command for File Sharing after Security Update 2017-001 on macOS 10.13.1.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/configureLocalKDC`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- A Mac without a working Local KDC would probably fail Kerberos logins to its own shared folders. (inferred)

## What you can do

- If File Sharing rejects valid logins, run: sudo /usr/libexec/configureLocalKDC. News sites reported this as Apple's own fix after Security Update 2017-001 on macOS 10.13.1. **Risk:** Non-destructive, per the man page. Advice was for 10.13.1 only; one admin on Jamf's forum said it did not help. ([reported](https://www.macrumors.com/2017/11/29/apple-macos-high-sierra-file-sharing-fix/))
- If cloned Macs share one LKDC identity, admins removed the three com.apple.kerberos.kdc items from the System keychain and the folder /var/db/krb5kdc, then ran configureLocalKDC. **Risk:** Destroys the local Kerberos database and certificate. Reported for Mac OS X 10.5 and 10.6 only. Try on a test machine or image first. ([reported](https://www.afp548.com/?p=371929))

## What it can reach

- **Entitlements:** none.

## Files

- `/var/db/krb5kdc/kdc.conf`: KDC configuration, referenced but not owned by the tool. ([source](https://www.unix.com/man-page/mojave/1/configureLocalKDC))
- `/Library/Keychains/System.keychain`: System keychain, referenced but not owned by the tool. ([source](https://www.unix.com/man-page/mojave/1/configureLocalKDC))
- `/Library/Preferences/SystemConfiguration/com.apple.smb.server`: SMB server settings that the tool refers to. ([source](https://www.unix.com/man-page/mojave/1/configureLocalKDC))
- `/Library/Preferences/com.apple.AppleFileServer`: AFP server settings that the tool refers to. ([source](https://www.unix.com/man-page/mojave/1/configureLocalKDC))

## launchd jobs

- `com.apple.configureLocalKDC` (daemon): `/System/Library/LaunchDaemons/com.apple.configureLocalKDC.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Mounting a Mac's SMB share from Linux without gutting the Mac's security](https://dev.to/tmlr/mounting-a-macs-smb-share-from-linux-without-gutting-the-macs-security-4ih5) (DEV Community, 2026-07-08): Shows with command output how SMB logins use the Local KDC, without naming this tool.
2. [Apple Shares Fix for File Sharing Issues Following macOS High Sierra Security Update](https://www.macrumors.com/2017/11/29/apple-macos-high-sierra-file-sharing-fix/) (MacRumors, 2017-11-29): Repeats Apple's repair steps and notes the later revised security update.
3. [Forum thread on cloned Macs that share a Local KDC](https://www.afp548.com/?p=371929) (AFP548, 2008-03-18): Shows how cloned images copy the LKDC identity and how admins created a new one on 10.5 and 10.6.
4. [How Fix File Sharing in macOS High Sierra After Installing the Root Bug Security Update](https://osxdaily.com/2017/11/29/fix-file-sharing-macos-high-sierra-security-update/) (OS X Daily, 2017-11-29): Says the repair applied only to 10.13.1; a commenter reports a later patch fixed File Sharing.
5. [Security Update 2017-001 (Root Password Patch) may Break Self Service when using SMB](https://community.jamf.com/general-discussions-2/security-update-2017-001-root-password-patch-may-break-self-service-when-using-smb-15165) (Jamf Nation, 2017): One admin suggests running the command by policy on patched Macs. Another says the fix did not seem to work.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to

## Discuss configureLocalKDC

Seen it use too much CPU, or know what is missing here? [Open an issue about configureLocalKDC](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=configureLocalKDC%3A%20&process=configureLocalKDC) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22configureLocalKDC%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/configurelocalkdc.md)
