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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/sessionlogoutd)

## Why it gets busy

- A user logs out of the graphical session. ([eclecticlight.co](https://eclecticlight.co/2023/03/22/fast-user-switching-how-it-works-and-when-to-use-it/), reported)
- The Mac logs a user out after a set idle time, which one admin found by searching the log for this process. ([timnash.co.uk](https://timnash.co.uk/macos-restarting-logging-out-when-screen-locked/), reported)

**Normal or not?** Log entries around a logout are expected and pair with the loginwindow login entries. One analysis says the logout states normally finish within about 0.5 seconds of confirmation.

## What you can do

- If its log entries match logouts nobody asked for, check the inactivity setting. In older macOS, untick "Log out after" in System Preferences \> Security & Privacy \> Advanced to stop idle logouts. **Risk:** An idle Mac stays logged in; an organization may require this setting. ([timnash.co.uk](https://timnash.co.uk/macos-restarting-logging-out-when-screen-locked/), reported)

## Is sessionlogoutd a virus?

The genuine sessionlogoutd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.sessionlogoutd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/sessionlogoutd`.

## Can I disable sessionlogoutd?

- Logging out would probably not complete normally. ([eclecticlight.co](https://eclecticlight.co/2023/03/22/fast-user-switching-how-it-works-and-when-to-use-it/), inferred)

## What does sessionlogoutd do?

This launchd daemon runs as root; one analysis lists the loginwindow state Startsessionlogoutd as step 10, after the user confirms the logout. Its entitlements also cover user personas, privacy permissions (TCC) and startup settings in NVRAM, but no source found explains how it uses them.

**Starts.** On demand.

**Connected with.** Log Out in the Apple menu, Log out automatically after inactivity, Login window.

**History.** First appearance not known; it is in a macOS Sierra log published in 2017. A 2026 test on macOS 26.6.2 no longer found its older message "logout is complete", but still found "Setting lastUserName".

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 10, among them private user data (2), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.sessionlogoutd`.

<details><summary>All 10 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.check-by-audit-token`

**Kernel and hardware**

- `com.apple.private.iokit.system-nvram-allow`
- `com.apple.private.security.nvram.recovery-boot-mode`

**Other**

- `com.apple.SystemConfiguration.SCDynamicStore-write-access`
- `com.apple.private.admin.writeconfig`
- `com.apple.private.logind.spi`
- `com.apple.private.security.storage-exempt.heritable`
- `com.apple.private.sessionagent.spi`
- `com.apple.usermanagerd.persona.logout`

</details>

## launchd jobs

- `com.apple.sessionlogoutd` (daemon): `/System/Library/LaunchDaemons/com.apple.sessionlogoutd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Complete the macOS ULS predicate: named GUI logout and SSH noise gate](https://github.com/wazuh/wazuh/issues/39233) (GitHub (wazuh), 2026-09-14): For defenders: which log messages name the user, how noisy it is, and changes between macOS versions.
2. [Fast user switching: how it works and when to use it](https://eclecticlight.co/2023/03/22/fast-user-switching-how-it-works-and-when-to-use-it/) (The Eclectic Light Company, 2023-03-22): Lists the loginwindow logout states in order, including this daemon's start.
3. [macOS restarting/logging out when screen locked](https://timnash.co.uk/macos-restarting-logging-out-when-screen-locked/) (Tim Nash, 2020-02-27): Log search for this process that traced surprise logouts to the inactivity setting.
4. [AUE\_LOGOUT](https://docs.jamf.com/de/compliance-reporter/documentation/AUE_LOGOUT.html) (Jamf): Sample audit record of a logout, with the process path, signer and parent process.

## What is missing

A supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about sessionlogoutd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sessionlogoutd%3A%20&process=sessionlogoutd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sessionlogoutd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
