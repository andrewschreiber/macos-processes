---
name: "swd"
summary: "Collects saved data after a failed sleep or wake and has spindump turn it into a Sleep Wake Failure report."
summary_basis: documented
path: "/System/Library/CoreServices/powerd.bundle/swd"
kind: daemon
launchd_labels: ["com.apple.powerd.swd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# swd

Collects saved data after a failed sleep or wake and has spindump turn it into a Sleep Wake Failure report.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Sleep and wake, Sleep Wake Failure reports, Console crash and diagnostic reports |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about swd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22swd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=swd%3A%20&process=swd) |

## What it does

Apple's published source, which may differ from the build in macOS 27.3, shows that swd reads the failure code recorded by the kernel and passes the failure text to spindump with any saved stack snapshot. For a failure in the EFI firmware phase, it takes a new snapshot itself, which does not show the moment of the failure.

**History.** An older published launchd job watched SleepWakeLog.dump and AppleOSXWatchdogLog.dump in /var/log; the later one watches SleepWakeStacks.gz instead. The man page is dated January 8, 2018.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.swd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/powerd.bundle/swd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Failed sleeps and wakes would probably no longer produce a Sleep Wake Failure report this way, and the saved snapshot would stay in /var/log. ([inferred](https://raw.githubusercontent.com/apple-oss-distributions/PowerManagement/main/swd/swd.c))

## Why it gets busy

- A failed sleep or wake left /var/log/SleepWakeStacks.gz, which swd unpacks and runs spindump on. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/PowerManagement/main/swd/swd.c))
- A watched log file stays on disk, so launchd keeps restarting swd. One user saw log messages that it ran for 0 seconds, with a 30 second delay before each new start. ([reported](https://web.archive.org/web/20261118061057/https://discussions.apple.com/thread/251323784), not rechecked)

**Normal or not?** A short run after a failed sleep or wake fits the published design, in which swd deletes /var/log/SleepWakeStacks.gz after spindump finishes. Repeated starts every 30 seconds suggest that a watched file was not removed.

## What you can do

- If the log repeats that com.apple.powerd.swd ran for 0 seconds, check /var/log for the files named in its launchd job. One user stopped the messages by removing the leftover /var/log/OSXWatchdogStacks.gz. **Risk:** Copy the file first, as it holds failure data. The watched file differs between macOS versions. One user's workaround, not Apple advice. ([reported](https://web.archive.org/web/20261118061057/https://discussions.apple.com/thread/251323784), not rechecked)
- If a Sleep Wake Failure report names swd as the process, start with the failure code. The cause is probably elsewhere, as swd runs after the failure. **Risk:** None. ([inferred](https://raw.githubusercontent.com/apple-oss-distributions/PowerManagement/main/swd/swd.c))

## What it can reach

- **Entitlements:** none.

## Files

- `/var/log/SleepWakeStacks.gz`: Compressed stack snapshot of sleep/wake failures, listed in Apple's header. ([source](https://raw.githubusercontent.com/apple-oss-distributions/xnu/main/iokit/IOKit/pwr_mgt/IOPMPrivate.h))
- `/var/log/SleepWakeFailureString.txt`: Text file for the sleep/wake failure string, per Apple's header. ([source](https://raw.githubusercontent.com/apple-oss-distributions/xnu/main/iokit/IOKit/pwr_mgt/IOPMPrivate.h))
- `/Library/Logs/DiagnosticReports`: swd looks here for the newest report whose name starts with Sleep Wake Failure. ([source](https://raw.githubusercontent.com/apple-oss-distributions/PowerManagement/main/swd/swd.c))
- `/var/db/PanicReporter/current.panic`: swd links the new report here if the Mac restarted after the failure and no panic file exists. ([source](https://raw.githubusercontent.com/apple-oss-distributions/PowerManagement/main/swd/swd.c))

## launchd jobs

- `com.apple.powerd.swd` (daemon): `/System/Library/LaunchDaemons/com.apple.powerd.swd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [swd.c, PowerManagement source](https://raw.githubusercontent.com/apple-oss-distributions/PowerManagement/main/swd/swd.c) (Apple open source on GitHub): Apple's source code, showing each step from failure code to report.
2. [\[Fixed\] com.apple.powerd.swd Service only ran for 0 seconds](https://web.archive.org/web/20261118061057/https://discussions.apple.com/thread/251323784) (Apple Community, archived copy): A user's log of the repeated 0 second starts and the leftover file that caused them.
3. [com.apple.powerd.swd.plist, older version](https://github.com/aosm/PowerManagement/blob/master/swd/com.apple.powerd.swd.plist) (GitHub mirror of Apple source): The older launchd job, with its 30 second throttle and watched files.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss swd

Seen it use too much CPU, or know what is missing here? [Open an issue about swd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=swd%3A%20&process=swd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22swd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/swd.md)
