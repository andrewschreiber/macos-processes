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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | uucp command, uux command, uuxqt |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about uucico](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22uucico%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=uucico%3A%20&process=uucico) |

## What it does

In master mode it calls a remote system; in slave mode, the default, it accepts a call and, if started by launchd, shows a login prompt. When it ends, it normally starts uuxqt, which runs the work orders that arrived.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.uucico"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/uucico`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Files and commands queued by uucp and uux are not sent. (inferred)
- Other systems cannot deliver files or work orders to this Mac. (inferred)

**Supported way to turn it off.** sudo launchctl disable system/com.apple.uucp (already the default)

## Why it gets busy

- Someone or a script ran uucp or uux without -r, which starts uucico to transfer the queued work. (documented)
- A crontab entry starts it periodically. (documented)
- The com.apple.uucp job is enabled and another system connected. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/uucp/main/com.apple.uucp.plist))
- It was started with -e or --loop, which keeps it running and in control of a port until killed. (documented)

**Normal or not?** If uucico runs on a Mac where nobody set up UUCP, find out what started it: a uucp or uux command, a cron entry, or an enabled com.apple.uucp job.

## What you can do

- If the service is active but unused, run: sudo launchctl bootout system/com.apple.uucp, then sudo launchctl disable system/com.apple.uucp. **Risk:** Other systems can no longer start UUCP sessions through launchd. A restart may be needed. ([reported](https://www.stigviewer.com/stigs/apple_macos_26_tahoe/2026-02-11/finding/V-277089))
- If calls started by uucp or uuto fail, queue with -r, then run uucico as the \_uucp user. **Risk:** Queued files wait until uucico runs. Reported on macOS Catalina; may differ on newer versions. ([reported](https://groups.google.com/g/comp.mail.uucp/c/7Y6wXnbESoE))
- If uucico refuses to retry after a failed call, run uucico -S with the system name to skip the wait. **Risk:** Repeated use can keep calling a system that is not answering. (documented)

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

Most useful first, by focus, evidence, resolution and how recent it is.

1. [The macOS system must disable Unix-to-Unix Copy Protocol (UUCP) service](https://www.stigviewer.com/stigs/apple_macos_26_tahoe/2026-02-11/finding/V-277089) (STIG Viewer, 2026): Audit commands that check whether the service is enabled or running on macOS 26, with the compliance reason.
2. [apple-oss-distributions/uucp](https://github.com/apple-oss-distributions/uucp) (GitHub): Apple's published UUCP source, including the launchd job and default configuration files.
3. [UUCP on macOS / \*BSD](https://classiccmp.org/pipermail/cctech/2020-July/044809.html) (classiccmp.org cctech list, 2020-07-01): Explains the launchd route for a UUCP node and a configuration file protection problem in macOS 10.14 and 10.15.
4. [UUCP on macOS / \*BSD](https://classiccmp.org/pipermail/cctech/2020-June/044746.html) (classiccmp.org cctech list, 2020-06-28): First-hand report of failed UUCP calls over SSH on a Mac, comparing binary permissions with Linux.

## Not known yet

- Result of removing it

## Discuss uucico

Seen it use too much CPU, or know what is missing here? [Open an issue about uucico](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=uucico%3A%20&process=uucico) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22uucico%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/uucico.md)
