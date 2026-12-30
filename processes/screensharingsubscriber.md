---
name: "ScreenSharingSubscriber"
summary: "Applies an organization's screen sharing settings from declarative device management and reports status back. It does not share your screen."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ScreenSharingSubscriber.xpc/Contents/MacOS/ScreenSharingSubscriber"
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

# ScreenSharingSubscriber

Applies an organization's screen sharing settings from declarative device management and reports status back. It does not share your screen.

macOS 14, 15, 26, 27 · Macs and VMs · XPC service, runs as \_rmd or logged-in user

[Web page with charts](https://usesour.com/docs/macos/screensharingsubscriber)

## Why it gets busy

- Logs show it fetching configurations by type, processing them and handling status keys during declarative management activity. ([derflounder.wordpress.com](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/), reported)

**Normal or not?** Users report seeing it in Activity Monitor with no active screen share and with remote management turned off. Its presence alone is not a sign of a remote session.

## Is ScreenSharingSubscriber a virus?

The genuine ScreenSharingSubscriber is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.ScreenSharingSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ScreenSharingSubscriber.xpc/Contents/MacOS/ScreenSharingSubscriber`.

## Can I disable ScreenSharingSubscriber?

- Managed screen sharing connections, connection groups and host restrictions would probably not be applied or updated. (inferred)
- The status of unresolved connection groups would probably not reach the management server. (inferred)

## What does ScreenSharingSubscriber do?

It is an XPC service inside Apple's private RemoteManagement framework. Logs published from macOS Sequoia show it handling three declaration types: screen sharing connections, connection groups and host settings. The same logs show it publishing a status item for connection groups whose members could not be resolved. Seeing it run does not by itself show that someone is viewing the screen.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Declarative device management (MDM), Screen Sharing, High-performance screen sharing.

**History.** Its screen sharing declarations are available from macOS 14, and the status item for unresolved connection groups from macOS 14.1.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.4 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 12, among them credentials and keys (2). They show what it may do, not what it does.

<details><summary>All 12 entitlements</summary>

**Credentials and keys**

- `com.apple.private.system-keychain`
- `keychain-access-groups`

**Other**

- `com.apple.application-identifier`
- `com.apple.private.managedclient.configurationprofiles.installsource`
- `com.apple.private.remotemanagement.subscriber`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.system-groups`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.temporary-exception.files.absolute-path.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

## Management profile keys

- `com.apple.configuration.screensharing.host.settings`: Sets host settings and restrictions, such as PreventCopyFilesFromHost, PreventCopyFilesToHost and PreventHighPerformanceConnections. macOS 14 and later. ([source](https://developer.apple.com/documentation/devicemanagement/screensharinghostsettings.md))
- `com.apple.configuration.screensharing.connection`: Configures a connection to a host, with host name, display name and display type. macOS 14 and later. ([source](https://developer.apple.com/documentation/devicemanagement/screensharingconnection.md))
- `com.apple.configuration.screensharing.connection.group`: Defines a named group of connections. macOS 14 and later. ([source](https://developer.apple.com/documentation/devicemanagement/screensharingconnectiongroup.md))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Reading DDM logging on macOS Sequoia](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/) (Der Flounder, 2025-08-19): Shows real log output from this process and how to filter the log for declarative management.
2. [Screen Sharing declarative configuration](https://support.apple.com/guide/deployment/dep26ac077b3/web) (Apple Platform Deployment): Explains each managed setting, including the default port and enrollment types.
3. [What is ScreenSharingSubscriber process on MacBook Pro?](https://web.archive.org/web/20261118130252/https://discussions.apple.com/thread/255337154) (Apple Community, 2023, archived copy): A user with remote management off asks why it runs and posts log entries.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about ScreenSharingSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenSharingSubscriber%3A%20&process=ScreenSharingSubscriber) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenSharingSubscriber%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
