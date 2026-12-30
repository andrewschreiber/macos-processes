---
name: "aslmanager"
summary: "Archives or deletes Apple System Log (ASL) files written by syslogd past their age or size limits; can compress rotated logs."
summary_basis: documented
path: "/usr/sbin/aslmanager"
kind: daemon
launchd_labels: ["com.apple.aslmanager"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# aslmanager

Archives or deletes Apple System Log (ASL) files written by syslogd past their age or size limits; can compress rotated logs.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Log files in /var/log, Apple System Log (ASL), syslogd |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about aslmanager](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22aslmanager%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=aslmanager%3A%20&process=aslmanager) |

## What it does

It first checks the database in /var/log/asl, then the files and directories named in /etc/asl.conf and the modules in /etc/asl. By default, the database keeps data for 7 days, and the oldest files are removed first when it is over its size limit.

**History.** The man page says it appeared in Mac OS X 10.6 and gained management of log files and ASL directories in OS X 10.9.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.aslmanager"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/aslmanager`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.aslmanager`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Old ASL data and rotated logs would probably stay past their limits and use more space over time. (inferred)
- Rotated logs set to be compressed would probably stay uncompressed. (inferred)

## Why it gets busy

- During a pass over the ASL database and rotated log files, it may compress, copy or delete files. ([documented](https://keith.github.io/xcode-man-pages/aslmanager.8.html))
- Users of old Mac OS X versions reported about 99% CPU; no recent reports were found. ([reported](https://web.archive.org/web/20261116184424/https://discussions.apple.com/thread/1831184), not rechecked)
- Another process logging very many messages probably gives it more data to scan and remove. (inferred)

**Normal or not?** It is normal for it to appear at various times, because syslogd starts it automatically. With default settings, it keeps the ASL database under 150,000,000 bytes, so a much larger /var/log/asl folder is worth a look.

## What you can do

- Run "sudo aslmanager -dd" for a dry run that prints what the tool would do. Add a level from 1 to 3 for more detail. **Risk:** Low: the man page says no actions are performed. Use -dd, not -d, which performs the real cleanup. ([documented](https://keith.github.io/xcode-man-pages/aslmanager.8.html))
- If the ASL database is too large, check store\_ttl and max\_store\_size in /etc/asl.conf; zero turns that limit off. **Risk:** Lower limits delete older logs sooner; with no size limit, a runaway process can fill the disk. ([documented](https://keith.github.io/xcode-man-pages/aslmanager.8.html))
- To keep install.log longer, edit the file line in /etc/asl/com.apple.install: set ttl to 365 or more and remove all\_max, as the CIS benchmark advises. **Risk:** Without all\_max, logs have no total size limit and can use much more disk space. ([reported](https://www.tenable.com/audits/items/CIS_Apple_macOS_26_Tahoe_v1.1.0_L1.audit:1696eb511e5a1aca4fffb3d7e65aceca))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.aslmanager`.

## Files

- `/var/log/asl`: Default location of the ASL database. ([source](https://keith.github.io/xcode-man-pages/aslmanager.8.html))
- `/etc/asl.conf`: Main configuration, including store\_ttl, max\_store\_size and archive. ([source](https://keith.github.io/xcode-man-pages/aslmanager.8.html))
- `/etc/asl`: Output module settings, such as ttl, all\_max, rotate and compress. ([source](https://keith.github.io/xcode-man-pages/aslmanager.8.html))
- `/var/log/asl.archive`: Archive folder used when -a is given without a path. ([source](https://keith.github.io/xcode-man-pages/aslmanager.8.html))

## launchd jobs

- `com.apple.aslmanager` (daemon): `/System/Library/LaunchDaemons/com.apple.aslmanager.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [ASLMANAGER(8) System Manager's Manual](https://keith.github.io/xcode-man-pages/aslmanager.8.html) (keith.github.io): Copy of Apple's man page with all options, default limits and output module rules.
2. [Log Retention with asl.conf](https://community.jamf.com/general-discussions-2/log-retention-with-asl-conf-39557) (Jamf Nation, 2015-04-27): Admins describe ttl settings being ignored in Yosemite, with one user's asl.conf workaround.

## Not known yet

- A supported way to turn it off
- What it connects to

## Discuss aslmanager

Seen it use too much CPU, or know what is missing here? [Open an issue about aslmanager](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=aslmanager%3A%20&process=aslmanager) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22aslmanager%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/aslmanager.md)
