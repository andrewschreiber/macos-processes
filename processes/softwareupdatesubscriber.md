---
name: "SoftwareUpdateSubscriber"
summary: "Applies software update settings and deadlines that an organization sends through declarative device management, and reports update status back."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/SoftwareUpdateSubscriber.xpc/Contents/MacOS/SoftwareUpdateSubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SoftwareUpdateSubscriber

Applies software update settings and deadlines that an organization sends through declarative device management, and reports update status back.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_rmd |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Device management (MDM), Declarative device management, Software Update, Beta updates |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about SoftwareUpdateSubscriber](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SoftwareUpdateSubscriber%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SoftwareUpdateSubscriber%3A%20&process=SoftwareUpdateSubscriber) |

## What it does

It is an XPC service in Apple's private RemoteManagement framework, with entitlements for software update preferences, the softwareupdated service and beta seeding. Published macOS Sequoia logs show it fetching update settings and specific-version enforcement configurations, and publishing pending version, install state, failure reason and beta enrollment.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.SoftwareUpdateSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/SoftwareUpdateSubscriber.xpc/Contents/MacOS/SoftwareUpdateSubscriber`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Managed software update settings and deadlines would probably not be applied. ([inferred](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/))
- The management service would probably stop getting fresh update status. ([inferred](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/))

## What you can do

- If a managed update does not install, read this process's log in Terminal: log show --last 1h --info --predicate 'process == "SoftwareUpdateSubscriber"' **Risk:** Read-only. Output can contain details about the Mac and its management, so check it before sharing. ([inferred](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/))
- For admins: check that TargetOSVersion and TargetBuildVersion in the enforcement declaration match an update Apple still offers. Otherwise the configuration stays active but the Mac cannot update. **Risk:** A corrected declaration can start an enforced update, 1 hour after restart if the Mac is not running at the target time. ([documented](https://developer.apple.com/documentation/devicemanagement/softwareupdateenforcementspecific.md))

## What it can reach

- **Entitlements:** 7. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.application-identifier`, `com.apple.private.remotemanagement.subscriber`, `com.apple.private.seeding.client`, `com.apple.private.softwareupdate.preferences`, `com.apple.private.softwareupdated.OSUpdate`, `com.apple.seeding.client-helper`, `com.apple.seeding.daemon.entitlement`

</details>

## Management profile keys

- `com.apple.configuration.softwareupdate.settings`: Declaration, macOS 15 or later, supervised Macs. Sets automatic updates, deferrals, beta enrollment, notifications and Background Security Improvements. ([source](https://developer.apple.com/documentation/devicemanagement/softwareupdatesettings.md))
- `com.apple.configuration.softwareupdate.enforcement.specific`: Declaration, macOS 14 or later, supervised Macs. Enforces a specific OS version, and optionally a build, at a set local date and time. ([source](https://developer.apple.com/documentation/devicemanagement/softwareupdateenforcementspecific.md))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Reading DDM logging on macOS Sequoia](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/) (Der Flounder, 2025-08-19): Explains reading device management logs, with sample output from this process on a managed Mac.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss SoftwareUpdateSubscriber

Seen it use too much CPU, or know what is missing here? [Open an issue about SoftwareUpdateSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SoftwareUpdateSubscriber%3A%20&process=SoftwareUpdateSubscriber) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SoftwareUpdateSubscriber%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/softwareupdatesubscriber.md)
