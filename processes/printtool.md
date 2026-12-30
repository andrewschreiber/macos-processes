---
name: "printtool"
summary: "Performs privileged configuration of the macOS printing system and can reset it from the command line."
summary_basis: documented
path: "/System/Library/Frameworks/ApplicationServices.framework/Frameworks/PrintCore.framework/Versions/A/printtool"
kind: daemon and agent
launchd_labels: ["com.apple.printtool.agent","com.apple.printtool.daemon"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# printtool

Performs privileged configuration of the macOS printing system and can reset it from the command line.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, root |
| Starts | On demand |
| Connected with | Printers & Scanners settings, Reset Printing System, Printing from apps |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about printtool](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22printtool%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=printtool%3A%20&process=printtool) |

## What it does

Part of the PrintCore framework, it has two launchd jobs: an agent that runs as the logged-in user and a daemon that runs as root. In a Mozilla bug report, code that asked for a native page format object made an app contact the agent, and an admin on the Jamf forum reported in 2013 that the Reset Printing System command invokes printtool.

**History.** The man page says it first appeared in Mac OS 10.4 and gained the reset command in 10.14.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.print.daemon.printtool"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ApplicationServices.framework/Frameworks/PrintCore.framework/Versions/A/printtool`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed only some of its launchd jobs, in a group of 140. The image, a VM without a display, booted, stayed up and passed our checks. We did not test removing it alone or in full.

**`launchctl disable`** (`com.apple.printtool.daemon`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Resetting the printing system would probably fail. (inferred)
- Printer setup changes that need elevated rights would probably fail, because the man page gives printtool this job. (inferred)

## What you can do

- If a prompt says printtool is trying to modify the printer settings, remove unused printers in System Settings \> Printers & Scanners. **Risk:** You must add a removed printer again to print to it. ([reported](https://macreports.com/printtool-is-trying-to-modify-the-printer-settings/))
- If other fixes fail, open System Settings \> Printers & Scanners, Control-click the printer list, and choose Reset Printing System. **Risk:** Deletes all printers, completed job information, and printer presets. You must add the printers again. ([documented](https://support.apple.com/en-mn/guide/mac-help/reset-printing-system-mac-solve-a-problem-mh14001/26/mac/26))
- Admins can reset printing by running printtool with --reset from its full path. If a script fails to clear printers on macOS 13.1, update to 13.2, which worked for two admins. **Risk:** Expect to add printers again. ([reported](https://community.jamf.com/general-discussions-2/programmatically-reset-printing-system-via-command-line-37995/index2.html))

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.
- **Mach services:** `com.apple.printtool.agent`, `com.apple.printtool.daemon`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.launchservices.cansetapplicationstrusted`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.xpc.smd-job-submit`, `com.apple.security.application-groups`

</details>

## launchd jobs

- `com.apple.printtool.agent` (agent): `/System/Library/LaunchAgents/com.apple.printtool.agent.plist`
- `com.apple.printtool.daemon` (daemon): `/System/Library/LaunchDaemons/com.apple.printtool.daemon.plist`

## Security history

- [CVE-2020-3915](https://support.apple.com/en-us/103028), fixed in macOS Catalina 10.15.4, Security Update 2020-002 Mojave, Security Update 2020-002 High Sierra: A malicious application may be able to overwrite arbitrary files. Apple names the component Printing, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Programmatically "reset printing system" via command line](https://community.jamf.com/general-discussions-2/programmatically-reset-printing-system-via-command-line-37995/index2.html) (Jamf Nation, 2013-10-18): Covers scripting the reset, a killed process with exit code 137, and a macOS 13.1 failure that 13.2 resolved.
2. [Apple macOS printtool Daemon Improper Input Validation Privilege Escalation Vulnerability](https://www.zerodayinitiative.com/advisories/ZDI-20-587/) (Zero Day Initiative, 2020-05-06): Ties CVE-2020-3915 to the daemon, with the cause and disclosure timeline.
3. [Mac e10s printing needs refactoring, causes sandbox violations to be logged](https://bugzilla.mozilla.org/show_bug.cgi?id=1328975) (Mozilla Bugzilla): Shows, with a stack trace, why a sandboxed browser process logs a denied lookup of the agent.
4. [Printtool is Trying to Modify the Printer Settings](https://macreports.com/printtool-is-trying-to-modify-the-printer-settings/) (macReports, 2022-04-06): Covers the recurring password prompt, including a user-permission cause not detailed here.

## Not known yet

- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss printtool

Seen it use too much CPU, or know what is missing here? [Open an issue about printtool](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=printtool%3A%20&process=printtool) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22printtool%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/printtool.md)
