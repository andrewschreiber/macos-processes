---
name: "auditd"
summary: "Manages log files of the old security audit system (OpenBSM), deprecated in macOS 11 and disabled since macOS 14."
summary_basis: documented
path: "/usr/sbin/auditd"
kind: daemon
launchd_labels: ["com.apple.auditd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# auditd

Manages log files of the old security audit system (OpenBSM), deprecated in macOS 11 and disabled since macOS 14.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Security audit logs in /var/audit, The audit command, CIS and DISA STIG compliance baselines |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about auditd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22auditd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=auditd%3A%20&process=auditd) |

## What it does

It answers requests from the audit command and notifications from the kernel, and its launchd job runs as root. Apple says a future macOS version will remove the audit system, and tells developers to use the EndpointSecurity API instead.

**History.** McAfee Research created the OpenBSM code for Apple in 2004. The macOS 27.3 manual still says that auditing can be turned back on.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.auditd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/auditd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Log files in /var/audit are probably no longer managed. A current audit trail may be missing. ([inferred](https://keith.github.io/xcode-man-pages/auditd.8.html))
- Checks that require auditing, such as the DISA STIG rule for macOS 15, will probably fail. ([inferred](https://www.tenable.com/audits/items/DISA_STIG_Apple_macOS_15_Sequoia_v1r4.audit:22872428b060baadbfde52fdf0127817))

**Supported way to turn it off.** If auditing was turned back on, sudo audit -t stops it and closes the log files.

## Why it gets busy

- Auditing was turned back on, and audit\_control selects many event classes, which probably means more work and disk writes. ([inferred](https://keith.github.io/xcode-man-pages/audit_control.5.html))
- Without an expire-after value in audit\_control, logs never expire and use more disk space over time. ([documented](https://keith.github.io/xcode-man-pages/audit_control.5.html))

**Normal or not?** If new audit logs appear in /var/audit on macOS 14 or later, check whether an admin or a compliance script turned auditing back on.

## What you can do

- If /var/audit grows too large, set expire-after in /etc/security/audit\_control, then run sudo audit -s to reload it. sudo audit -e removes logs that already meet the rule. **Risk:** Expired logs are removed; check retention rules and export the logs you need first. ([documented](https://keith.github.io/xcode-man-pages/audit.8.html))
- If too many events are recorded, reduce the classes in the flags and naflags lines of audit\_control. **Risk:** Removed classes are no longer recorded, which may break a compliance rule or leave an investigation gap. ([documented](https://keith.github.io/xcode-man-pages/audit_control.5.html))
- To use auditing on macOS 14 or later, copy /etc/security/audit\_control.example to /etc/security/audit\_control, run sudo launchctl enable system/com.apple.auditd, and restart. **Risk:** You depend on a system that Apple says it will remove, and logs use disk space. ([documented](https://keith.github.io/xcode-man-pages/auditd.8.html))
- Check the policy line in audit\_control for ahlt. The manual recommends cnt without ahlt, unless you want the Mac to halt when it cannot audit. **Risk:** With cnt, processes continue even when events are not audited, so records can be missing. ([documented](https://keith.github.io/xcode-man-pages/audit_control.5.html))

## What it can reach

- **Entitlements:** 2, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.auditd`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.auditd`

**Other:** `com.apple.private.protected-audit-control`

</details>

## Files

- `/var/audit`: Default audit log directory. ([source](https://keith.github.io/xcode-man-pages/auditd.8.html))
- `/etc/security/audit_control`: Sets event classes, log directory, file size, expiration and policy. ([source](https://keith.github.io/xcode-man-pages/audit_control.5.html))
- `/etc/security/audit_control.example`: Template that Apple says to copy or rename to turn auditing back on. ([source](https://keith.github.io/xcode-man-pages/auditd.8.html))
- `/etc/security`: Also holds audit\_class, audit\_event and audit\_warn. ([source](https://keith.github.io/xcode-man-pages/auditd.8.html))

## launchd jobs

- `com.apple.auditd` (daemon): `/System/Library/LaunchDaemons/com.apple.auditd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [WWDC22 session 110345 on Endpoint Security](https://developer.apple.com/videos/play/wwdc2022/110345) (developer.apple.com, 2022): Apple explains which Endpoint Security events replace the audit trail, including login and authentication events.
2. [AUDIT\_CONTROL(5) File Formats Manual](https://keith.github.io/xcode-man-pages/audit_control.5.html) (keith.github.io): Copy of Apple's manual page with every configuration line, policy flag and default.
3. [APPL-15-001003 - The macOS system must enable security auditing.](https://www.tenable.com/audits/items/DISA_STIG_Apple_macOS_15_Sequoia_v1r4.audit:22872428b060baadbfde52fdf0127817) (tenable.com): Gives the DISA STIG commands that turn on auditing in macOS 15.
4. [3.1 Ensure Security Auditing Is Enabled](https://www.tenable.com/audits/items/CIS_Apple_macOS_14.0_Sonoma_v2.0.0_L1.audit:249c7df808f94171458e6b803fbb2a77) (tenable.com): Shows why the CIS benchmark for macOS 14 still asks for this service.

## Not known yet

- Result of removing it
- What it connects to

## Discuss auditd

Seen it use too much CPU, or know what is missing here? [Open an issue about auditd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=auditd%3A%20&process=auditd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22auditd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/auditd.md)
