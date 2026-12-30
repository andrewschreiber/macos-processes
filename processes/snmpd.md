---
name: "snmpd"
summary: "The Net-SNMP agent that ships with macOS, which answers information requests from network monitoring software."
summary_basis: documented
path: "/usr/sbin/snmpd"
kind: daemon
launchd_labels: ["org.net-snmp.snmpd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# snmpd

The Net-SNMP agent that ships with macOS, which answers information requests from network monitoring software.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Kept running by launchd |
| Connected with | SNMP network monitoring, Monitoring servers such as Nagios and PRTG |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about snmpd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22snmpd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=snmpd%3A%20&process=snmpd) |

## What it does

The launchd job org.net-snmp.snmpd runs it as root and keeps it alive. Nagios documentation says it is not enabled by default, so a running copy usually means that someone or a management tool turned it on.

**History.** A 2006 bug report covers Net-SNMP 5.2.1 on Mac OS X, and a 2016 article shows 5.6.2.1 on OS X El Capitan.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/snmpd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- SNMP tools can no longer read data such as uptime, load, disk space and network traffic through the built-in agent. (inferred)

**Supported way to turn it off.** sudo launchctl unload -w /System/Library/LaunchDaemons/org.net-snmp.snmpd.plist

## Why it gets busy

- A monitoring server polls often or walks large parts of the SNMP data tree. (inferred)
- Disk storage queries (hrStorage) hung snmpd at 100% CPU in a 2006 report about Net-SNMP 5.2.1 on Mac OS X. The ticket closed without a confirmed fix, and it is not known to affect current macOS. ([reported](https://sourceforge.net/p/net-snmp/bugs/1744/))

**Normal or not?** On a Mac that is monitored over SNMP, a running org.net-snmp.snmpd job and a listener on UDP port 161 are expected. If nobody set up monitoring, find out who enabled it, because it is reported to be off by default.

## What you can do

- If no monitoring system uses this Mac, run: sudo launchctl unload -w /System/Library/LaunchDaemons/org.net-snmp.snmpd.plist **Risk:** Monitoring servers that poll this Mac over SNMP get no answers and may raise an alert. ([reported](https://qiita.com/butada/items/40f1f35c32570de21981))
- If you need SNMP, replace the community string "public" in /etc/snmp/snmpd.conf with your own, keep it read-only and limit it to the monitoring server's address. **Risk:** Monitoring fails until the server uses the same string. Back up the file first, because a mistake can stop snmpd from answering. ([reported](https://library.nagios.com/?p=53776))
- If local queries work but the monitoring server gets no answer, allow /usr/sbin/snmpd in the macOS firewall options. **Risk:** Other computers on the network can then reach snmpd, so restrict access first. ([reported](https://library.nagios.com/?p=53776))

## What it can reach

- **Entitlements:** none.
- **Network:** It answers SNMP requests, by Net-SNMP default on UDP port 161 on all IPv4 interfaces. It can also send trap notifications if the configuration names a receiver.

## Files

- `/etc/snmp/snmpd.conf`: Community strings, access limits, and system name, contact and location. ([source](https://library.nagios.com/?p=53776))
- `/System/Library/LaunchDaemons/org.net-snmp.snmpd.plist`: The launchd job. ([source](https://library.nagios.com/?p=53776))

## launchd jobs

- `org.net-snmp.snmpd` (daemon): `/System/Library/LaunchDaemons/org.net-snmp.snmpd.plist`

## Security history

- [CVE-2023-38601](https://support.apple.com/en-us/HT213843), fixed in macOS Ventura 13.5: An app may be able to modify protected parts of the file system. Apple names the component Net-SNMP, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [How to Install and Configure SNMP on macOS Monterey for Nagios Monitoring](https://library.nagios.com/?p=53776) (Nagios Library, 2025-03-28): Covers setup, local tests, firewall steps and Nagios configuration, but omits the command that starts the job.
2. [Starting snmpd on OS X El Capitan (article in Japanese)](https://qiita.com/butada/items/40f1f35c32570de21981) (Qiita, 2016-04-19): Shows start, test and stop commands with 5.6.2.1 sample output.
3. [snmpd.conf(5)](https://manpages.debian.org/unstable/snmpd/snmpd.conf.5.en.html) (Debian Manpages): Explains each configuration directive. Debian ships a different version, so details and paths can differ.
4. [How do I activate SNMP on macOS to monitor it with PRTG?](https://helpdesk.paessler.com/en/support/solutions/articles/76000042360-how-do-i-activate-snmp-on-macos-to-monitor-it-with-prtg) (Paessler, 2025-09-09): Shows the snmpconf setup assistant and PRTG sensors. Paessler no longer maintains it, and some steps look old.
5. [\#1744 hrStorage erroneous results and hangs in Mac OS X](https://sourceforge.net/p/net-snmp/bugs/1744/) (SourceForge, 2006-12-31): Old but detailed report of storage queries that hang snmpd or return wrong values.

## Not known yet

- Result of removing it

## Discuss snmpd

Seen it use too much CPU, or know what is missing here? [Open an issue about snmpd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=snmpd%3A%20&process=snmpd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22snmpd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/snmpd.md)
