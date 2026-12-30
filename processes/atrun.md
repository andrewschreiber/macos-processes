---
name: "atrun"
summary: "Runs commands queued with at and batch once their start time has passed. Off by default in macOS."
summary_basis: documented
path: "/usr/libexec/atrun"
kind: daemon
launchd_labels: ["com.apple.atrun"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# atrun

Runs commands queued with at and batch once their start time has passed. Off by default in macOS.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On a schedule |
| Connected with | at command, batch command, atq and atrm commands |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about atrun](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22atrun%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=atrun%3A%20&process=atrun) |

## What it does

When its job is enabled, launchd starts atrun periodically as root. Before starting a job, atrun checks the owner's account and refuses if it is locked or expired.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.atrun"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/atrun`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Jobs queued with at and batch do not run, which is the macOS default. ([documented](https://keith.github.io/xcode-man-pages/at.1.html))

**Supported way to turn it off.** Off by default. To reverse the enabling command in Apple's man page: sudo launchctl unload -w /System/Library/LaunchDaemons/com.apple.atrun.plist

## Why it gets busy

- Queued at jobs reach their start time. All due jobs in the lowercase queues start in one pass. ([documented](https://keith.github.io/xcode-man-pages/atrun.8.html))
- A batch job is waiting and the load average is below the limit. The default limit is 1.5 times the number of active CPUs. ([documented](https://keith.github.io/xcode-man-pages/at.1.html))

**Normal or not?** By default atrun is never invoked; if it runs, an administrator, a script or other software enabled its launchd job. Repeated launches are then expected: a 2018 copy of the job shows a 30 second interval. To list the pending jobs of all users, run atq as root.

## What you can do

- If at jobs never run, enable atrun: sudo launchctl load -w /System/Library/LaunchDaemons/com.apple.atrun.plist **Risk:** Due jobs already in the queue will start, and users allowed to use at can schedule commands. ([documented](https://keith.github.io/xcode-man-pages/atrun.8.html))
- If a prompt appears when you schedule a job, add /usr/libexec/atrun to Full Disk Access in the privacy settings. This report dates from 2021. **Risk:** Queued commands may access private data such as mail, messages and backups. ([reported](https://theevilbit.github.io/beyond/beyond_0014))
- If an unexpected job runs, list the queue with sudo atq, read a job with at -c and its number, then delete it with atrm and its number. **Risk:** A deleted job must be scheduled again. Keep a copy first if investigating an incident. ([documented](https://keith.github.io/xcode-man-pages/at.1.html))
- To limit who can schedule jobs, list permitted users in /usr/lib/cron/at.allow. **Risk:** Once this file exists, only listed users and the superuser can use at. ([documented](https://keith.github.io/xcode-man-pages/at.1.html))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicySysAdminFiles`.
- **Entitlements:** 2, among them private user data (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.backgroundtaskmanagement.manage`

</details>

## Files

- `/usr/lib/cron/jobs`: Queued job files. A 2021 article gives the location as /private/var/at/jobs. ([source](https://keith.github.io/xcode-man-pages/atrun.8.html))
- `/usr/lib/cron/spool`: Output spool files. ([source](https://keith.github.io/xcode-man-pages/atrun.8.html))
- `/etc/pam.d/atrun`: PAM configuration for the account check. ([source](https://keith.github.io/xcode-man-pages/atrun.8.html))
- `/usr/lib/cron/at.allow and /usr/lib/cron/at.deny`: Lists of who may use at. ([source](https://keith.github.io/xcode-man-pages/at.1.html))

## launchd jobs

- `com.apple.atrun` (daemon): `/System/Library/LaunchDaemons/com.apple.atrun.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Beyond the good ol' LaunchAgents - 14 - atrun](https://theevilbit.github.io/beyond/beyond_0014) (theevilbit.github.io, 2021-04-27): Describes atrun as a persistence method, explains job file names and shows how to list and read queued jobs.
2. [Qiita article on using the at command on a Mac (in Japanese)](https://qiita.com/shge/items/6c43947a77abd9d2d1b2) (Qiita, 2021-02-17): Setup with Full Disk Access. The author says a restart disables atrun again.
3. [Beyond good ol' LaunchAgent - part 1](https://isc.sans.edu/diary/24274) (SANS Internet Storm Center, 2018-11-04): Prints the launchd job with its interval and Disabled key, contrasts at with cron and covers periodic.

## Not known yet

- Result of removing it
- What it connects to

## Discuss atrun

Seen it use too much CPU, or know what is missing here? [Open an issue about atrun](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=atrun%3A%20&process=atrun) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22atrun%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/atrun.md)
