---
name: "ManagedAppsSubscriber"
summary: "Probably applies managed app settings from an organization's device management service and passes them to the system's app distribution services."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ManagedAppsSubscriber.xpc/Contents/MacOS/ManagedAppsSubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ManagedAppsSubscriber

Probably applies managed app settings from an organization's device management service and passes them to the system's app distribution services.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_rmd, logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Declarative device management (DDM), Managed apps from work or school, Managed app configuration |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about ManagedAppsSubscriber](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ManagedAppsSubscriber%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ManagedAppsSubscriber%3A%20&process=ManagedAppsSubscriber) |

## What it does

This XPC service in Apple's private RemoteManagement framework has entitlements for a remote management subscriber role, managed app distribution through declarative device management (DDM), and app configuration through managedappsd, which suggests that other services do the installing. No Apple page or independent article naming it was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.ManagedAppsSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ManagedAppsSubscriber.xpc/Contents/MacOS/ManagedAppsSubscriber`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.1 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Managed app declarations would probably not be applied, so the organization's app installs, updates or settings could stall. (inferred)

## Why it gets busy

- Probably when a managed app declaration is added, changed or removed. (inferred)

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.application-identifier`, `com.apple.devicemanagementclient.managedappsd.appconfig`, `com.apple.private.managedappdistribution.ddm`, `com.apple.private.remotemanagement.subscriber`

</details>

## Management profile keys

- `com.apple.configuration.app.managed`: Configures a managed app on macOS 26 or later. This process's role is inferred from its entitlements; Apple's page does not name it. ([source](https://developer.apple.com/documentation/devicemanagement/appmanaged.md))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss ManagedAppsSubscriber

Seen it use too much CPU, or know what is missing here? [Open an issue about ManagedAppsSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ManagedAppsSubscriber%3A%20&process=ManagedAppsSubscriber) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ManagedAppsSubscriber%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/managedappssubscriber.md)
