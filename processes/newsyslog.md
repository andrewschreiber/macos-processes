---
name: "newsyslog"
summary: "Archives log files when they reach a set size or age, and deletes the oldest archives."
summary_basis: documented
path: "/usr/sbin/newsyslog"
kind: daemon
launchd_labels: ["com.apple.newsyslog"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# newsyslog

Archives log files when they reach a set size or age, and deletes the oldest archives.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On a schedule |
| Connected with | Log files in /var/log, Custom log rotation rules in /etc/newsyslog.d |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 27) |
| Discuss | [GitHub issues about newsyslog](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22newsyslog%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=newsyslog%3A%20&process=newsyslog) |

## What it does

launchd runs it as root for a short pass that checks each configured log against limits for size, elapsed time or a set hour. A due log becomes logfile.0, older copies move up one number, an empty log replaces it, and newsyslog can compress archives and signal the program that writes the log, syslogd by default.

**History.** The manual says it originated from NetBSD, first appeared in FreeBSD 2.2, and credits Theodore Ts'o of MIT Project Athena, with a 1987 MIT copyright.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.newsyslog"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/newsyslog`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Logs that depend on its rules, including custom ones in /etc/newsyslog.d, would keep growing without being archived. (inferred)

## Why it gets busy

- Apple's published launchd job starts it at 30 minutes past each hour, with low-priority disk access. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/crontabs/main/files/LaunchDaemons/com.apple.newsyslog.plist))
- Probably a very large log due for rotation with compression on, because the whole file must be read and compressed. (inferred)

**Normal or not?** A brief run about once an hour, as root from /usr/sbin/newsyslog, matches Apple's published job. The manual calls it quite fast and says hourly runs have no ill effects.

## What you can do

- To see why each log is or is not rotated, without changing anything, run: sudo newsyslog -nv. **Risk:** Low; -n only prints what would be done. (documented)
- If a service cannot write to its log after rotation, add its owner and group to that log's line in /etc/newsyslog.d. **Risk:** A wrong owner can block the service's log writes. ([reported](https://patelhiren.com/blog/macos-newsyslog-openclaw-logs/))
- If a wildcard rule rotates its own archives, limit the pattern to \*.log and set the G flag. **Risk:** That rule no longer rotates logs with other extensions. ([reported](https://richard-purves.com/2017/11/08/log-rotation-mac-admin-cheats-guide/))

## What it can reach

- **Entitlements:** none.

## Files

- `/etc/newsyslog.conf`: Main configuration file, listing logs with their mode, number of archives, size, time and flags. ([source](https://raw.githubusercontent.com/apple-oss-distributions/crontabs/main/files/newsyslog.conf))
- `/etc/newsyslog.d/`: Extra rules; files ending in .conf are read along with the main file. ([source](https://www.unix.com/man_page/osx/8/newsyslog))
- `/var/log/`: Holds logs named in Apple's published default configuration, such as wtmp and ftp.log. ([source](https://raw.githubusercontent.com/apple-oss-distributions/crontabs/main/files/newsyslog.conf))

## launchd jobs

- `com.apple.newsyslog` (daemon): `/System/Library/LaunchDaemons/com.apple.newsyslog.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Using macOS newsyslog to Rotate Service Logs](https://patelhiren.com/blog/macos-newsyslog-openclaw-logs/) (patelhiren.com, 2026-02-25): Shows a service losing write access after rotation, and the owner and group fields that fixed it.
2. [Log Rotation](https://richard-purves.com/2017/11/08/log-rotation-mac-admin-cheats-guide/) (richard-purves.com, 2017-11-08): A Mac admin explains one rule file for a whole log folder and the wildcard pitfall.
3. [Managing the Log File](https://www.cougar.eu.com/useful-guides/weewx-guides/macOS/manage-macos-log-files.html) (cougar.eu.com): Daily and weekly rules, with a reason to skip compression while an app is still writing.
4. [Example newsyslog configuration for rotating Rails log files on Mac OS X](https://gist.github.com/johncarney/fd72402a0c8119eb48f5) (gist.github.com): Explains a one-line rule's fields; comments ask about Rails failing to write after rotation.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss newsyslog

Seen it use too much CPU, or know what is missing here? [Open an issue about newsyslog](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=newsyslog%3A%20&process=newsyslog) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22newsyslog%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/newsyslog.md)
