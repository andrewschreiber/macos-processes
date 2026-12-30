---
name: "xprotectd"
summary: "The XProtect daemon, which helps detect and block known malware by watching running programs, scripts and pasted commands."
summary_basis: reported
path: "/usr/libexec/xprotectd"
kind: daemon
launchd_labels: ["com.apple.security.xprotectd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# xprotectd

The XProtect daemon, which helps detect and block known malware by watching running programs, scripts and pasted commands.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Kept running by launchd |
| Connected with | XProtect, Terminal paste protection, Pasted command blocking in terminal apps, "A script was blocked because it contains malware" alert |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about xprotectd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22xprotectd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=xprotectd%3A%20&process=xprotectd) |

## What it does

Apple's man page calls it a subsystem of XProtect. User-posted logs show it stopping a group of processes after a "rules engine deny" and requesting a malware alert, which syspolicyd records and shows.

**History.** A researcher found its paste event strings in macOS 26.3, and paste protections shipped in 26.4. The sources read do not say when the daemon first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.xprotectd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/xprotectd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 2.7 to 2.8 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- XProtect's behavior checks, which one developer found missing where the daemon could not start. ([reported](https://github.com/summythq/anathema/pull/519))
- Paste protection, which also fails with System Integrity Protection off: the daemon reportedly checks this at startup and disables itself. ([reported](https://objective-see.org/blog/blog_0x87.html))

## Why it gets busy

- Commands pasted into a terminal app, because Apple says XProtect traces and inspects the resulting process tree. ([documented](https://support.apple.com/guide/security/terminal-and-script-protections-sece3b202c4b/web))
- Many program launches or file operations, such as large builds. Each exec, open, rename, unlink and copy event is probably extra work. ([inferred](https://objective-see.org/blog/blog_0x87.html))
- A restart loop without the EndpointSecurity driver, as on some custom installs. One developer counted 33 restarts in five and a half minutes. ([reported](https://github.com/summythq/anathema/pull/519))

**Normal or not?** It normally runs all the time as root, kept alive by launchd. Repeated exits with "Failed to get matching service" are not normal; one developer traced them to a missing EndpointSecurity driver.

## What you can do

- Right after an app or script is killed without a clear error, run: log show --last 15m --info --predicate 'process == "xprotectd" OR process == "syspolicyd"'. Look for "Killing container due to rules engine deny" at that time. **Risk:** None, it only reads logs. They may not show the trigger. ([reported](https://github.com/can1357/oh-my-pi/issues/23179))
- If the block came from a web domain that you know is flagged in error, report it at websitereview.apple.com. **Risk:** The block stays until Apple changes the listing. Make sure the domain is not really compromised. ([reported](https://github.com/can1357/oh-my-pi/issues/23179))
- If a tool's bundled browser is killed at launch, update the tool. One user fixed this by moving from Playwright 1.58.2 to 1.62.1, with its newer Chromium. **Risk:** A version you change inside another tool may be undone by its next upgrade. The reporter did not determine whether the detection was a false positive. ([reported](https://github.com/garrytan/gstack/issues/2554))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceEndpointSecurityClient`, all files (Full Disk Access).
- **Entitlements:** 9, among them private user data (1), security controls (4). They show what it may do, not what it does.
- **Network:** Apple says XProtect checks network artifacts associated with pasted commands against its Safe Browsing Service. A user's log shows Safe Browsing hash replies inside xprotectd, which also links Apple's SafariSafeBrowsing framework.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Security controls:** `com.apple.developer.endpoint-security.client`, `com.apple.private.endpoint-security.client`, `com.apple.private.security.syspolicy.report-metrics`, `com.apple.private.syspolicy.perform-evaluations`

**Other:** `com.apple.private.CFPasteboard.invalidate-caches`, `com.apple.private.endpointsecurity.publisher`, `com.apple.private.security.signal-exempt`, `com.apple.private.xpc.launchd.per-user-lookup`

</details>

## Files

- `/System/Library/LaunchDaemons/com.apple.security.xprotectd.plist`: The launchd job that starts the daemon, per its man page. It is configuration, not user data.

## launchd jobs

- `com.apple.security.xprotectd` (daemon): `/System/Library/LaunchDaemons/com.apple.security.xprotectd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Objective-See's Blog: analysis of Apple's native paste protection](https://objective-see.org/blog/blog_0x87.html) (objective-see.org, 2026-03-31): Patrick Wardle's analysis of its event subscriptions, entitlements, and why other security tools cannot use the paste event.
2. [Terminal and script protections](https://support.apple.com/guide/security/terminal-and-script-protections-sece3b202c4b/web) (support.apple.com, 2026-08-03): Apple's conditions for paste warnings, pasted command blocking and script scanning.
3. [macOS sometimes detect OMP work as malaware...](https://github.com/can1357/oh-my-pi/issues/23179) (github.com, 2026-12-16): How a file name that looks like a web domain can trigger a block, and how to find the trigger.
4. [installers: endpointsecurityd and xprotectd off while there is no EndpointSecurity kext](https://github.com/summythq/anathema/pull/519) (github.com, 2026-12-24): For builders of custom macOS installs: why the daemon restarts without the EndpointSecurity driver.
5. [Fixes the macOS 26 CIS 5.10 XProtect policy failing between scans](https://github.com/fleetdm/fleet/pull/62686) (github.com, 2026-12-23): For admins: why compliance checks should not expect XProtectPluginService to run constantly, unlike xprotectd.

## Not known yet

- A supported way to turn it off

## Discuss xprotectd

Seen it use too much CPU, or know what is missing here? [Open an issue about xprotectd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=xprotectd%3A%20&process=xprotectd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22xprotectd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/xprotectd.md)
