---
name: "PasswordService"
summary: "Password server daemon for Open Directory, Mac OS X Server's directory service, which stores and checks network users' passwords."
summary_basis: documented
path: "/usr/sbin/PasswordService"
kind: daemon
launchd_labels: ["com.apple.PasswordService"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PasswordService

Password server daemon for Open Directory, Mac OS X Server's directory service, which stores and checks network users' passwords.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/passwordservice)

## Why it gets busy

- Many authentication requests for Open Directory accounts. (inferred)
- Probably synchronization with other password servers. ([unix.com](https://www.unix.com/man-page/mojave/8/PasswordService), inferred)

## What you can do

- Read the logs in /Library/Logs/PasswordService for errors, sync trouble or ordinary activity. **Risk:** None from reading, but logs may contain account details, so check before sharing. ([unix.com](https://www.unix.com/man-page/mojave/8/PasswordService), inferred)

## Is PasswordService a virus?

The genuine PasswordService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.PasswordService"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/PasswordService`.

## Can I disable PasswordService?

- Probably authentication of users whose AuthenticationAuthority points to ApplePasswordServer, normally those in an Open Directory LDAP server. ([unix.com](https://www.unix.com/man-page/mojave/8/PasswordService), inferred)

## What does PasswordService do?

Services ask it to authenticate users whose AuthenticationAuthority attribute begins with ";ApplePasswordServer;", using methods such as APOP, CRAM-MD5, DIGEST-MD5, MS-CHAPv2 and NTLM. It also enforces password policies, such as minimum length and required changes.

**Starts.** Restarted under conditions.

**Connected with.** Open Directory, macOS Server, Network user accounts, Password policies (pwpolicy).

**History.** Wikipedia says it arrived with Open Directory 2 in Mac OS X Server 10.3, succeeding Authentication Manager. Apple discontinued macOS Server on April 21, 2022, but the daemon is still present in macOS 27.3.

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
- **Network:** Apple's OS X Server 4.0 guide lists ports 106 and 3659 and describes replication traffic between servers. No source found confirms these ports for macOS 27.

## Files

- `/Library/Logs/PasswordService/`: Holds ApplePasswordServer.Error.log, ApplePasswordServer.Replication.log and ApplePasswordServer.Server.log. ([source](https://www.unix.com/man-page/mojave/8/PasswordService))
- `/var/db/authserver/authservermain`: Password database, which the mkpassdb man page says to guard. ([source](https://keith.github.io/xcode-man-pages/mkpassdb.8.html))
- `/var/db/authserver/authserverreplicas`: Password server replica table. ([source](https://keith.github.io/xcode-man-pages/mkpassdb.8.html))
- `/Library/Preferences/com.apple.passwordserver.plist`: Preferences file. ([source](https://keith.github.io/xcode-man-pages/mkpassdb.8.html))

## launchd jobs

- `com.apple.PasswordService` (daemon): `/System/Library/LaunchDaemons/com.apple.PasswordService.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [mkpassdb man page](https://keith.github.io/xcode-man-pages/mkpassdb.8.html) (keith.github.io): Documents the tool that manages the password database, keys and replicas, and warns about destructive options.
2. [PasswordService in Uninterruptible wait](https://www.afp548.com/forums/topic/passwordservice-in-uninterruptible-wait/amp/) (AFP548, 2008-02-05): An admin on Mac OS X 10.4.11 asks about disk waits on an Open Directory master. No confirmed cause.
3. [OS X Server 4.0 Advanced Administration: Open Directory](https://help.apple.com/advancedserveradmin/mac/4.0/en.lproj/apd39C9CF1E-7EFF-469B-AAC8-04BBFB2371E9.html) (help.apple.com): Apple's advice on ports, backup media and replication traffic for Open Directory servers.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about PasswordService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PasswordService%3A%20&process=PasswordService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PasswordService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
