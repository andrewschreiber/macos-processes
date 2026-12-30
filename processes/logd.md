---
name: "logd"
summary: "Collects and compresses unified log entries from other processes, then keeps them in memory or writes them to disk."
summary_basis: documented
path: "/usr/libexec/logd"
kind: daemon
launchd_labels: ["com.apple.logd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# logd

Collects and compresses unified log entries from other processes, then keeps them in memory or writes them to disk.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Kept running by launchd |
| Connected with | Console app, log command in Terminal, Unified log |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about logd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22logd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=logd%3A%20&process=logd) |

## What it does

Processes that use os\_log share memory pages with logd, and logging policy decides whether an entry stays in a ring buffer or goes to persistent storage. launchd starts logd as root at load and keeps it alive.

**History.** The unified log replaced most text logs in macOS 10.12 Sierra in 2016. With the same storage limit, Eclectic Light measured typical coverage of about 20 days in 2017 and about 19 hours on macOS 27.2.1.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.logd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/logd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 16 MB |
| CPU time, idle desktop | 0.87 s in 30 minutes, 6.24 s in the first hour after startup |
| Wakeups, idle desktop | 79 in 30 minutes |
| Memory, login screen | 3.5 to 3.8 MB (4 runs) |
| CPU time, minimal VM image | 23 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The log command gets the memory buffer and the stored log through logd, so log show on the live system would lose its source. (inferred)
- New entries would not be saved to disk, leaving gaps for troubleshooting and security investigations. (inferred)

## Why it gets busy

- Another process floods the log. Users in an older Apple Community thread saw logd CPU use drop after they quit Chrome. ([reported](https://web.archive.org/web/20261117021938/https://discussions.apple.com/thread/7679225), not rechecked)
- Rotating files, removing old entries, and recording statistics may add load. ([reported](https://eclecticlight.co/2025/09/29/inside-the-unified-log-3-log-storage-and-attrition/))

**Normal or not?** A diagnostics folder of roughly 1 to 2 GB is ordinary. Eclectic Light reports that logd trims Persist to about 520 to 530 MB, by size and not by age, so a busy Mac's log can normally cover less than a day.

## What you can do

- Find the process that floods the log: logdata.statistics files in /private/var/db/diagnostics list the top 20 processes by entry count for each rotated Persist file. **Risk:** Reading changes nothing. A high count does not prove a fault. ([reported](https://eclecticlight.co/2025/09/29/inside-the-unified-log-3-log-storage-and-attrition/))
- Review third-party software that logs heavily, especially Login Items & Extensions and leftovers such as old printer software. **Risk:** Do not expect the log to reach back much further. ([reported](https://eclecticlight.co/2026/07/01/get-more-from-your-macs-log-by-extending-its-duration/))
- Limit a noisy subsystem with the log config command or a property list in /Library/Preferences/Logging. **Risk:** May hide evidence of a real fault. Existing entries are not affected. ([reported](https://eclecticlight.co/2026/04/30/control-what-gets-written-to-the-log/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicySysAdminFiles`.
- **Entitlements:** 14, among them private user data (1), protected system storage (2), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.logd`, `com.apple.logd.admin`, `com.apple.logd.cachedelete`.
- **Listening sockets:** `BSDSystemLogger`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.LogdPreferencesCache`, `com.apple.rootless.volume.Preboot`

**Kernel and hardware:** `com.apple.private.exclaves.kernel-domain`, `com.apple.private.kernel.get-kext-info`

**Other:** `com.apple.TapToRadarKit.service-access`, `com.apple.developer.hardened-process`, `com.apple.developer.hardened-process.hardened-heap`, `com.apple.notify.root_access`, `com.apple.private.logging.helper`, `com.apple.private.persona-proc-info`, `com.apple.private.persona-read-all`, `com.apple.private.set-atm-diagnostic-flag`, `com.apple.security.exception.sysctl.read-only`

</details>

## Files

- `/private/var/db/diagnostics/Persist`: Main log store: around 50 tracev3 files of up to about 10.5 MB each. ([source](https://eclecticlight.co/2025/09/29/inside-the-unified-log-3-log-storage-and-attrition/))
- `/private/var/db/diagnostics/Special`: Fault and error entries, kept longer than those in Persist. ([source](https://eclecticlight.co/2025/09/29/inside-the-unified-log-3-log-storage-and-attrition/))
- `/private/var/db/uuidtext`: Message content that entries refer to; can exceed 1 GB. ([source](https://eclecticlight.co/2025/09/29/inside-the-unified-log-3-log-storage-and-attrition/))
- `/private/var/db/diagnostics/logdata.statistics.0.jsonl`: Log maintenance statistics, including which processes wrote the most entries. ([source](https://eclecticlight.co/2025/09/29/inside-the-unified-log-3-log-storage-and-attrition/))

## Management profile keys

- `com.apple.system.logging: System > Enable-Private-Data`: True enables private data logging system-wide. ([source](https://developer.apple.com/documentation/devicemanagement/systemlogging.md))
- `com.apple.system.logging: Subsystems`: Sets the logging level per named subsystem. ([source](https://developer.apple.com/documentation/devicemanagement/systemlogging.md))

## launchd jobs

- `com.apple.logd` (daemon): `/System/Library/LaunchDaemons/com.apple.logd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [The active log is getting briefer](https://eclecticlight.co/2026/12/11/the-active-log-is-getting-briefer/) (The Eclectic Light Company, 2026-12-11): Measures log coverage and write rates from 2017 to macOS 27.
2. [Any (developer) option to override log quarantine?](https://developer.apple.com/forums/thread/814022) (Apple Developer Forums, 2026-01): An Apple engineer explains why entries from a process that logs too much get dropped. Does not name logd.
3. [How does macOS keep its log?](https://eclecticlight.co/2026/02/23/how-does-macos-keep-its-log/) (The Eclectic Light Company, 2026-02-23): Covers logd\_helper, coprocessor logs, and temporary storage on the Preboot volume before login.
4. [Inside the Unified Log 3: Log storage and attrition](https://eclecticlight.co/2025/09/29/inside-the-unified-log-3-log-storage-and-attrition/) (The Eclectic Light Company, 2025-09-29): Shows the stages of entry removal and how to read the statistics files.
5. [Inside the macOS log: logd and the files that it manages](https://eclecticlight.co/2017/10/10/inside-the-macos-log-logd-and-the-files-that-it-manages/) (The Eclectic Light Company, 2017-10-10): An early look at logd's files and purge records, with outdated retention figures.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss logd

Seen it use too much CPU, or know what is missing here? [Open an issue about logd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=logd%3A%20&process=logd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22logd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/logd.md)
