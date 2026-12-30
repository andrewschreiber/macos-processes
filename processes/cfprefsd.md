---
name: "cfprefsd"
summary: "Reads, caches and saves settings of apps and macOS, which reach it through Apple's CFPreferences and NSUserDefaults programming interfaces."
summary_basis: documented
path: "/usr/sbin/cfprefsd"
kind: daemon and agent
launchd_labels: ["com.apple.cfprefsd.xpc.agent","com.apple.cfprefsd.xpc.daemon"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# cfprefsd

Reads, caches and saves settings of apps and macOS, which reach it through Apple's CFPreferences and NSUserDefaults programming interfaces.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, root |
| Starts | On demand |
| Connected with | App settings and preferences, System Settings, The defaults command in Terminal, Preference files (.plist) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about cfprefsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cfprefsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cfprefsd%3A%20&process=cfprefsd) |

## What it does

Apple's man page calls it the defaults server. launchd defines two jobs: an agent that runs as the logged-in user and a daemon that runs as root, so more than one copy is expected. It can keep a whole preference file in memory, so the file on disk may be out of date. The man page says it has no configuration options and that users should not run it manually.

**History.** The man page is dated October 2011. The Eclectic Light Company reports that the service runs from OS X 10.9 Mavericks onward, and that trashing or editing preference files then became unreliable.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.cfprefsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/cfprefsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 26.3 MB in 12 copies |
| CPU time, idle desktop | 0.3 s in 30 minutes, 9.6 s in the first hour after startup |
| Wakeups, idle desktop | 126 in 30 minutes |
| Started by launchd | 12 times in the first hour |
| Memory, login screen | 3.5 to 3.7 MB in up to 2 copies (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps and macOS components that use CFPreferences or NSUserDefaults cannot read or save settings through it. (inferred)
- The defaults command probably could not change settings reliably. ([inferred](https://eclecticlight.co/2023/07/28/how-preferences-do-and-dont-work/))

## Why it gets busy

- Probably an app or script that reads or writes settings very often, because this process serves each request. (inferred)

**Normal or not?** Copies running as root and as logged-in users are expected. A preference file may differ from what an app shows, because changes can stay in memory before they are written.

## What you can do

- If an edited preference file reverts, change the setting in the app or with the defaults command, which works through cfprefsd. **Risk:** A wrong key or value can make the app misbehave. Note the old value first. ([reported](https://eclecticlight.co/2023/07/28/how-preferences-do-and-dont-work/))
- To reset an app's settings, quit it, then run defaults delete with its preference domain, which is more robust than deleting the file. **Risk:** Removes all settings in that domain; have a recent backup first. ([reported](https://eclecticlight.co/2026/05/19/settings-preferences-and-defaults/))
- If old values survive defaults delete, run: killall -u $USER cfprefsd. A 2015 forum reply says this flushes the cache. **Risk:** Community workaround, not Apple guidance; Apple staff replied that defaults delete should normally work by itself. ([reported](https://developer.apple.com/forums/thread/20595))

## What it can reach

- **Entitlements:** 13, among them protected system storage (2), security controls (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.cfprefsd.agent`, `com.apple.cfprefsd.daemon`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.CoreRoutine`, `com.apple.private.security.storage.preferences`

**Security controls:** `com.apple.private.amfi.version-restriction`

**Other:** `com.apple.private.MobileContainerManager.otherIdLookup`, `com.apple.private.trust-ubiquity-kvstore-identifier`, `com.apple.private.vfs.allow-low-space-writes`, `com.apple.private.xpc.launchd.ios-system-session`, `com.apple.security.enterprise-volume-access`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.system-groups`, `platform-application`, `seatbelt-profiles`

</details>

## Files

- `~/Library/Preferences`: User settings, stored as property lists. Files in the ByHost subfolder can override those in the main folder. ([source](https://eclecticlight.co/2023/07/28/how-preferences-do-and-dont-work/))
- `/Library/Preferences`: System-wide settings. ([source](https://eclecticlight.co/2023/07/28/how-preferences-do-and-dont-work/))
- `~/Library/Containers/<app>/Data/Library/Preferences`: Settings of sandboxed apps, in each app's container. ([source](https://eclecticlight.co/2025/11/01/explainer-preferences/))

## launchd jobs

- `com.apple.cfprefsd.xpc.agent` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.cfprefsd.xpc.agent.plist`
- `com.apple.cfprefsd.xpc.daemon` (daemon): `/System/Library/LaunchDaemons/com.apple.cfprefsd.xpc.daemon.plist`

## Security history

- [CVE-2021-30995](https://support.apple.com/en-us/HT212978), fixed in macOS Monterey 12.1: A malicious application may be able to elevate privileges. Apple names the component Preferences, not this process.
- [CVE-2021-1815](https://support.apple.com/en-us/HT212325), fixed in macOS Big Sur 11.3: A local user may be able to modify protected parts of the file system. Apple names the component Preferences, not this process.
- [CVE-2020-9839](https://support.apple.com/en-us/HT211170), fixed in macOS Catalina 10.15.5: An application may be able to gain elevated privileges. Apple names the component System Preferences, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Settings, preferences and defaults](https://eclecticlight.co/2026/05/19/settings-preferences-and-defaults/) (The Eclectic Light Company, 2026-05-19): Recent guide to changing settings safely, with defaults commands and reader comments.
2. [How Preferences do and don't work](https://eclecticlight.co/2023/07/28/how-preferences-do-and-dont-work/) (The Eclectic Light Company, 2023-07-28): Explains why edited or deleted preference files come back.
3. [macOS & NSUserDefaults](https://developer.apple.com/forums/thread/116297) (Apple Developer Forums, 2019-05): Shows the sandbox log error that mentions cfprefsd, and what cleared it for different developers.
4. [Sticky preferences: why trashing or editing them may not change anything](https://eclecticlight.co/2017/07/06/sticky-preferences-why-trashing-or-editing-them-may-not-change-anything/) (The Eclectic Light Company, 2017-07-06): Describes how Mavericks changed preference handling.
5. [User Defaults Caching](https://developer.apple.com/forums/thread/20595) (Apple Developer Forums, 2015-09): Apple staff reply: defaults delete should work unless preference files were already deleted by hand.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss cfprefsd

Seen it use too much CPU, or know what is missing here? [Open an issue about cfprefsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cfprefsd%3A%20&process=cfprefsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cfprefsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/cfprefsd.md)
