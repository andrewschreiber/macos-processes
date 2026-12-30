---
name: "sessionlogoutd"
summary: "Helps finish a user logout: the login window starts it near the end, and it records the logout in system logs."
summary_basis: reported
path: "/System/Library/CoreServices/sessionlogoutd"
kind: daemon
launchd_labels: ["com.apple.sessionlogoutd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# sessionlogoutd

Helps finish a user logout: the login window starts it near the end, and it records the logout in system logs.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Log Out in the Apple menu, Log out automatically after inactivity, Login window |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about sessionlogoutd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sessionlogoutd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sessionlogoutd%3A%20&process=sessionlogoutd) |

## What it does

This launchd daemon runs as root; one analysis lists the loginwindow state Startsessionlogoutd as step 10, after the user confirms the logout. Its entitlements also cover user personas, privacy permissions (TCC) and startup settings in NVRAM, but no source found explains how it uses them.

**History.** First appearance not known; it is in a macOS Sierra log published in 2017. A 2026 test on macOS 26.6.2 no longer found its older message "logout is complete", but still found "Setting lastUserName".

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.sessionlogoutd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/sessionlogoutd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Logging out would probably not complete normally. ([inferred](https://eclecticlight.co/2023/03/22/fast-user-switching-how-it-works-and-when-to-use-it/))

## Why it gets busy

- A user logs out of the graphical session. ([reported](https://eclecticlight.co/2023/03/22/fast-user-switching-how-it-works-and-when-to-use-it/))
- The Mac logs a user out after a set idle time, which one admin found by searching the log for this process. ([reported](https://timnash.co.uk/macos-restarting-logging-out-when-screen-locked/))

**Normal or not?** Log entries around a logout are expected and pair with the loginwindow login entries. One analysis says the logout states normally finish within about 0.5 seconds of confirmation.

## What you can do

- If its log entries match logouts nobody asked for, check the inactivity setting. In older macOS, untick "Log out after" in System Preferences \> Security & Privacy \> Advanced to stop idle logouts. **Risk:** An idle Mac stays logged in; an organization may require this setting. ([reported](https://timnash.co.uk/macos-restarting-logging-out-when-screen-locked/))

## What it can reach

- **Entitlements:** 10, among them private user data (2), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.sessionlogoutd`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.access.modify`, `com.apple.private.tcc.manager.check-by-audit-token`

**Kernel and hardware:** `com.apple.private.iokit.system-nvram-allow`, `com.apple.private.security.nvram.recovery-boot-mode`

**Other:** `com.apple.SystemConfiguration.SCDynamicStore-write-access`, `com.apple.private.admin.writeconfig`, `com.apple.private.logind.spi`, `com.apple.private.security.storage-exempt.heritable`, `com.apple.private.sessionagent.spi`, `com.apple.usermanagerd.persona.logout`

</details>

## launchd jobs

- `com.apple.sessionlogoutd` (daemon): `/System/Library/LaunchDaemons/com.apple.sessionlogoutd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Complete the macOS ULS predicate: named GUI logout and SSH noise gate](https://github.com/wazuh/wazuh/issues/39233) (GitHub (wazuh), 2026-09-14): For defenders: which log messages name the user, how noisy it is, and changes between macOS versions.
2. [Fast user switching: how it works and when to use it](https://eclecticlight.co/2023/03/22/fast-user-switching-how-it-works-and-when-to-use-it/) (The Eclectic Light Company, 2023-03-22): Lists the loginwindow logout states in order, including this daemon's start.
3. [macOS restarting/logging out when screen locked](https://timnash.co.uk/macos-restarting-logging-out-when-screen-locked/) (Tim Nash, 2020-02-27): Log search for this process that traced surprise logouts to the inactivity setting.
4. [AUE\_LOGOUT](https://docs.jamf.com/de/compliance-reporter/documentation/AUE_LOGOUT.html) (Jamf): Sample audit record of a logout, with the process path, signer and parent process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss sessionlogoutd

Seen it use too much CPU, or know what is missing here? [Open an issue about sessionlogoutd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sessionlogoutd%3A%20&process=sessionlogoutd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sessionlogoutd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sessionlogoutd.md)
