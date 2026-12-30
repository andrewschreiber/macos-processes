---
name: "tftpd"
summary: "Built-in TFTP server, off by default, that lets network devices fetch or, where allowed, write files without a password."
summary_basis: documented
path: "/usr/libexec/tftpd"
kind: daemon
launchd_labels: ["com.apple.tftpd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# tftpd

Built-in TFTP server, off by default, that lets network devices fetch or, where allowed, write files without a password.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | TFTP file transfers, launchctl in Terminal |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about tftpd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tftpd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tftpd%3A%20&process=tftpd) |

## What it does

launchd starts it from /System/Library/LaunchDaemons/tftp.plist, and Apple's man page says not to start it by hand. TFTP has no login, so the server only hands out publicly readable files. It can write to existing files that are publicly writable, and it creates new files only with the -w or -W option. With the -s option it starts as root, locks itself into one directory, then switches to the user "nobody" unless another user is set.

**History.** The man page says tftpd first appeared in 4.2BSD. Edwin Groothuis later rewrote the code to support RFC 2348 (block size). A 2009 guide already covers turning it on in Mac OS X Leopard and Snow Leopard.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.tftpd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/tftpd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Other devices cannot download files from this Mac or upload to it over TFTP. (inferred)

**Supported way to turn it off.** sudo launchctl disable system/com.apple.tftpd keeps it from starting. sudo launchctl bootout system/com.apple.tftpd stops a loaded service.

## Why it gets busy

- Network clients are reading or writing files over TFTP. (inferred)

**Normal or not?** If it is loaded or running, someone or some software turned it on. To check, run: launchctl print system/com.apple.tftpd

## What you can do

- If you do not need TFTP, run sudo launchctl bootout system/com.apple.tftpd, then sudo launchctl disable system/com.apple.tftpd. The security guide says a restart may be needed. **Risk:** Devices can no longer fetch files from this Mac over TFTP. ([reported](https://www.stigviewer.com/stigs/apple_macos_26_tahoe/2026-02-11/finding/V-277108))
- If a client cannot read a file, check that it is in the served directory and publicly readable; tftpd refuses other files. **Risk:** Anyone who can reach the Mac over the network can read that file without a password. ([documented](https://leancrew.com/all-this/man/man8/tftpd.html))
- If a client cannot upload, check that the target file exists and is publicly writable. Without -w or -W, tftpd does not create new files. **Risk:** Any host that can reach the service can overwrite the file. ([documented](https://leancrew.com/all-this/man/man8/tftpd.html))

## What it can reach

- **Entitlements:** none.
- **Listening sockets:** `Listeners`.
- **Network:** It answers TFTP requests on UDP 69 from any host that can reach the port.

## Files

- `/System/Library/LaunchDaemons/tftp.plist`: The launchd job. Its program arguments set the options and the directories that may be served. ([source](https://leancrew.com/all-this/man/man8/tftpd.html))
- `/private/tftpboot`: The directory the service serves, according to several setup guides. ([source](https://tunnelsup.com/using-the-built-in-macos-ftp-tftp-sftp-and-http-servers))

## launchd jobs

- `com.apple.tftpd` (daemon): `/System/Library/LaunchDaemons/tftp.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [The macOS system must disable Trivial File Transfer Protocol (TFTP) service](https://www.stigviewer.com/stigs/apple_macos_26_tahoe/2026-02-11/finding/V-277108) (stigviewer.com, 2026-02-11): Security baseline rule for macOS 26, with a check script and commands to turn the service off.
2. [How to enable tftpd or tftp service on OS X](https://jackalltrade.blogspot.com/2016/07/how-to-enable-tftpd-or-tftp-service-on.html) (jackalltrade.blogspot.com, 2016-07-07): Covers starting, testing with a local file and stopping the service on OS X 10.11.5.
3. [Enabling tftpd on Mac OS X Snow Leopard](https://keremerkan.dev/posts/enabling-tftpd-on-macos-x-snow-leopard) (keremerkan.dev, 2009-07-08): Older guide that separates turning it on once from turning it on at every boot.
4. [TFTPD(8) System Manager's Manual](https://leancrew.com/all-this/man/man8/tftpd.html) (leancrew.com): Web copy of the man page, with all options, supported RFCs and file size limits.
5. [Using the Built-In macOS FTP, TFTP, SFTP, and HTTP Servers](https://tunnelsup.com/using-the-built-in-macos-ftp-tftp-sftp-and-http-servers) (tunnelsup.com, 2016-10-21): Short commands to start and stop this and other file servers of that era.

## Not known yet

- Result of removing it

## Discuss tftpd

Seen it use too much CPU, or know what is missing here? [Open an issue about tftpd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tftpd%3A%20&process=tftpd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tftpd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/tftpd.md)
