---
name: "uucico"
summary: "Transfers files and remote command requests between computers over UUCP, an old Unix-to-Unix copy system. Off by default in macOS."
summary_basis: documented
path: "/usr/sbin/uucico"
kind: daemon
launchd_labels: ["com.apple.uucp"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# uucico

Transfers files and remote command requests between computers over UUCP, an old Unix-to-Unix copy system. Off by default in macOS.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/uucico)

## Why it gets busy

- Someone or a script ran uucp or uux without -r, which starts uucico to transfer the queued work. (documented)
- A crontab entry starts it periodically. (documented)
- The com.apple.uucp job is enabled and another system connected. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/uucp/main/com.apple.uucp.plist), documented)
- It was started with -e or --loop, which keeps it running and in control of a port until killed. (documented)

**Normal or not?** If uucico runs on a Mac where nobody set up UUCP, find out what started it: a uucp or uux command, a cron entry, or an enabled com.apple.uucp job.

## What you can do

- If the service is active but unused, run: sudo launchctl bootout system/com.apple.uucp, then sudo launchctl disable system/com.apple.uucp. **Risk:** Other systems can no longer start UUCP sessions through launchd. A restart may be needed. ([stigviewer.com](https://www.stigviewer.com/stigs/apple_macos_26_tahoe/2026-02-11/finding/V-277089), reported)
- If calls started by uucp or uuto fail, queue with -r, then run uucico as the \_uucp user. **Risk:** Queued files wait until uucico runs. Reported on macOS Catalina; may differ on newer versions. ([groups.google.com](https://groups.google.com/g/comp.mail.uucp/c/7Y6wXnbESoE), reported)
- If uucico refuses to retry after a failed call, run uucico -S with the system name to skip the wait. **Risk:** Repeated use can keep calling a system that is not answering. (documented)

## Is uucico a virus?

The genuine uucico is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.uucico"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/uucico`.

## Can I disable uucico?

- Files and commands queued by uucp and uux are not sent. (inferred)
- Other systems cannot deliver files or work orders to this Mac. (inferred)

**Supported way to turn it off.** sudo launchctl disable system/com.apple.uucp (already the default)

## What does uucico do?

In master mode it calls a remote system; in slave mode, the default, it accepts a call and, if started by launchd, shows a login prompt. When it ends, it normally starts uuxqt, which runs the work orders that arrived.

**Starts.** On demand.

**Connected with.** uucp command, uux command, uuxqt.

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
- **Listening sockets:** `Listeners`.
- **Network:** It connects to UUCP systems that an administrator configured. If com.apple.uucp is enabled, launchd accepts incoming connections on the uucp service port and hands them to uucico.

## Files

- `/private/etc/uucp`: Configuration folder, where Apple's build installs passwd, port and sys. ([source](https://raw.githubusercontent.com/apple-oss-distributions/uucp/main/Makefile))
- `/private/var/spool/uucp`: Spool folder, owned by \_uucp. ([source](https://raw.githubusercontent.com/apple-oss-distributions/uucp/main/Makefile))
- `/private/var/log/uucp`: Log folder, owned by \_uucp. ([source](https://raw.githubusercontent.com/apple-oss-distributions/uucp/main/Makefile))
- `/System/Library/LaunchDaemons/com.apple.uucp.plist`: The launchd job. Apple's published copy is marked disabled. ([source](https://raw.githubusercontent.com/apple-oss-distributions/uucp/main/Makefile))

## launchd jobs

- `com.apple.uucp` (daemon): `/System/Library/LaunchDaemons/com.apple.uucp.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [The macOS system must disable Unix-to-Unix Copy Protocol (UUCP) service](https://www.stigviewer.com/stigs/apple_macos_26_tahoe/2026-02-11/finding/V-277089) (STIG Viewer, 2026): Audit commands that check whether the service is enabled or running on macOS 26, with the compliance reason.
2. [apple-oss-distributions/uucp](https://github.com/apple-oss-distributions/uucp) (GitHub): Apple's published UUCP source, including the launchd job and default configuration files.
3. [UUCP on macOS / \*BSD](https://classiccmp.org/pipermail/cctech/2020-July/044809.html) (classiccmp.org cctech list, 2020-07-01): Explains the launchd route for a UUCP node and a configuration file protection problem in macOS 10.14 and 10.15.
4. [UUCP on macOS / \*BSD](https://classiccmp.org/pipermail/cctech/2020-June/044746.html) (classiccmp.org cctech list, 2020-06-28): First-hand report of failed UUCP calls over SSH on a Mac, comparing binary permissions with Linux.

## What is missing

Result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about uucico](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=uucico%3A%20&process=uucico) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22uucico%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
