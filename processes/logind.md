---
name: "logind"
summary: "Tracks login sessions, connects other processes to the login window's agent, and writes the password file for automatic login."
summary_basis: reported
path: "/System/Library/CoreServices/logind"
kind: daemon
launchd_labels: ["com.apple.logind"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# logind

Tracks login sessions, connects other processes to the login window's agent, and writes the password file for automatic login.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Kept running by launchd |
| Connected with | Login window, Automatic login (Users & Groups settings), Fast user switching |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about logind](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22logind%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=logind%3A%20&process=logind) |

## What it does

OffSec's analysis of macOS 12.3 found calls to create, list, switch and close sessions; clients ask logind (Mach service com.apple.logind) for the session agent, loginwindow, which calls back to logind for the privileged step. It is separate from loginwindow and from systemd-logind on Linux.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.logind"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/logind`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Memory, login screen | 1.7 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Setting or changing automatic login would probably fail. ([inferred](https://www.offsec.com/blog/in-the-hunt-for-the-macos-autologin-setup-process/))
- Creating login sessions and switching users would probably fail. ([inferred](https://www.offsec.com/blog/in-the-hunt-for-the-macos-autologin-setup-process/))

**Supported way to turn it off.** No supported switch for logind is known. To turn off only automatic login: System Settings \> Users & Groups \> Automatically log in as \> Off.

## Why it gets busy

**Normal or not?** The normal copy is /System/Library/CoreServices/logind, with signing identifier com.apple.logind. Its launchd job runs as root, starts at load and is kept alive, so expect it to run all the time.

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicySysAdminFiles`.
- **Entitlements:** 5, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.logind`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.SystemConfiguration.SCDynamicStore-write-access`, `com.apple.private.sessionagent.spi`, `com.apple.private.sessionmanager`, `com.apple.private.sessionowner.spi`

</details>

## Files

- `/etc/kcpassword`: Obfuscated automatic login password; treat it as sensitive. OffSec's file tracing showed logind writing it when automatic login was set. ([source](https://www.offsec.com/blog/in-the-hunt-for-the-macos-autologin-setup-process/))

## Management profile keys

- `Automatic login user name (Login Window payload)`: Configures automatic login, not the logind process, on supervised Macs with macOS 14 or later. ([source](https://support.apple.com/en-al/guide/deployment/dep2a822b29/web))
- `Automatic login password (Login Window payload)`: Optional automatic login password (macOS 14 or later). Without it, setup happens the next time the named user logs in. ([source](https://support.apple.com/en-al/guide/deployment/dep2a822b29/web))
- `Fast User Switching (Login Window payload)`: Allows fast user switching to be turned on; does not control logind. ([source](https://support.apple.com/en-al/guide/deployment/dep2a822b29/web))

## launchd jobs

- `com.apple.logind` (daemon): `/System/Library/LaunchDaemons/com.apple.logind.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Why it gets busy
- Fixes specific to this process
- What it connects to

## Discuss logind

Seen it use too much CPU, or know what is missing here? [Open an issue about logind](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=logind%3A%20&process=logind) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22logind%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/logind.md)
