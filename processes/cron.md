---
name: "cron"
summary: "Runs scheduled commands from crontab files, checking every minute whether one is due."
summary_basis: documented
path: "/usr/sbin/cron"
kind: daemon
launchd_labels: ["com.vix.cron"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# cron

Runs scheduled commands from crontab files, checking every minute whether one is due.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | crontab command in Terminal, Scheduled scripts and backups, Login Items & Extensions settings, Full Disk Access |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about cron](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cron%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cron%3A%20&process=cron) |

## What it does

launchd starts cron when /etc/crontab or a file in /usr/lib/cron/tabs exists, so a running cron usually means that someone or some software added a scheduled job. It reloads changed crontabs without a restart and mails any command output to the crontab's owner. Apple still ships it but recommends launchd for timed jobs.

**History.** cron came with Mac OS X. Apple intended launchd, released in Mac OS X 10.4 Tiger in 2005, to replace it. macOS Sequoia removed the related periodic tool but kept cron.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.cron"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/cron`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Jobs in user crontabs and /etc/crontab do not run on schedule. (documented)
- Backups, scripts or third-party tools that need a crontab entry stop without a visible error. (inferred)

**Supported way to turn it off.** On macOS 15, the Legacy Background Tasks toggle in System Settings \> General \> Login Items & Extensions. An accepted Apple forum answer from the beta period says it controls whether cron jobs can run. Not confirmed for macOS 27.

## Why it gets busy

- A scheduled command is due; the load normally belongs to that command, not to cron. (inferred)
- A crontab changed. cron checks modification times each minute and reloads the crontabs that changed. (documented)

**Normal or not?** cron wakes once a minute to check its schedule, so brief, regular activity is by design. It is expected to run when /etc/crontab or a file in /usr/lib/cron/tabs exists.

## What you can do

- List jobs with crontab -l for your account and sudo crontab -l for root, then edit the unwanted line with crontab -e. **Risk:** Listing changes nothing. Removing a line stops that job, which may be a backup or needed by other software. (inferred)
- If jobs fail with "Operation not permitted", add /usr/sbin/cron in System Settings \> Privacy & Security \> Full Disk Access. Press Shift-Command-G to reach /usr/sbin. **Risk:** Every command cron starts also gets full disk access. ([reported](https://brandur.org/fragments/modals-mysterious-macos-cron-failures))
- Move jobs missed during sleep to a launchd job with StartCalendarInterval, which runs when the Mac wakes. **Risk:** Needs a property list. Remove the old crontab line, or the job runs twice. A Mac that is off still misses the job. ([documented](https://developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/ScheduledJobs.html))

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.backgroundtaskmanagement.manage`

</details>

## Files

- `/usr/lib/cron/tabs`: One crontab file per user account, named after the account.
- `/private/var/at/tabs`: Where crontab stores the files, according to a security researcher. Only root can read it. ([source](https://theevilbit.github.io/beyond/beyond_0004/))
- `/etc/crontab`: Optional system crontab, in a different format from user crontabs.
- `/System/Library/LaunchDaemons/com.vix.cron.plist`: Launchd job that starts cron.

## launchd jobs

- `com.vix.cron` (daemon): `/System/Library/LaunchDaemons/com.vix.cron.plist`

## Security history

We found no Apple security entry that names it. There may be one.

- MITRE ATT&CK [T1053.003](https://attack.mitre.org/techniques/T1053/003/) (abused): Adversaries may abuse the cron utility to perform task scheduling for initial or recurring execution of malicious code.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [MacOS Sonoma cron job doesn't have access to ~/.Trash even though it has full system access](https://developer.apple.com/forums/thread/745692) (Apple Developer Forums, 2024-02): An Apple engineer explains why privacy controls and scripts work badly together. The Trash problem stays open.
2. [Modals & mysterious macOS Cron failures](https://brandur.org/fragments/modals-mysterious-macos-cron-failures) (brandur.org, 2024-03-05): A nightly backup that failed under cron on Ventura, fixed with Full Disk Access.
3. [When Cron Jobs Disappear: MacOS Sleep](https://www.josephspurrier.com/macos-sleep-cron) (josephspurrier.com, 2026-04-13): Compares scheduled wake, caffeinate and launchd for jobs missed during sleep.
4. [Beyond the good ol' LaunchAgents - 4 - cron jobs](https://theevilbit.github.io/beyond/beyond_0004/) (theevilbit.github.io, 2021-03-18): For defenders: crontab locations and tools that notice a new cron job.
5. [Scheduling Timed Jobs](https://developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/ScheduledJobs.html) (Apple Developer Documentation Archive): Apple's comparison of cron and launchd, including when the Mac sleeps or is off.

## Not known yet

- Result of removing it
- What it connects to

## Discuss cron

Seen it use too much CPU, or know what is missing here? [Open an issue about cron](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cron%3A%20&process=cron) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cron%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/cron.md)
