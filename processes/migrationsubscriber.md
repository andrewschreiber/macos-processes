---
name: "MigrationSubscriber"
summary: "Probably applies an organization's managed Migration Assistant settings by passing device management declarations to the system migration service."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/MigrationSubscriber.xpc/Contents/MacOS/MigrationSubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MigrationSubscriber

Probably applies an organization's managed Migration Assistant settings by passing device management declarations to the system migration service.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_rmd |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Migration Assistant, Setup Assistant, Device management (MDM), Automated Device Enrollment |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about MigrationSubscriber](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MigrationSubscriber%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MigrationSubscriber%3A%20&process=MigrationSubscriber) |

## What it does

It is an XPC service in Apple's private RemoteManagement framework, with entitlements marking it as a remote management subscriber and a client of the system migration daemon. No source found names the process, so its link to Apple's documented Migration Assistant declaration is a deduction.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.MigrationSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/MigrationSubscriber.xpc/Contents/MacOS/MigrationSubscriber`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the organization's Migration Assistant settings, such as required and excluded folders, would not apply during setup of a new Mac. (inferred)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.application-identifier`, `com.apple.private.remotemanagement.subscriber`, `com.apple.private.systemmigration.daemonclient`

</details>

## Management profile keys

- `com.apple.configuration.migration-assistant.settings`: Configures Migration Assistant during Setup Assistant. Needs macOS 26.4 or later and supervision. Its link to this process is inferred. ([source](https://developer.apple.com/documentation/devicemanagement/migrationassistantsettings.md))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Managed Migration Assistant for macOS](https://support.apple.com/guide/deployment/dep4f861792f/web) (Apple Platform Deployment, 2026-03-24): Lists requirements, connection options and reporting for managed migration. Does not name this process.
2. [MigrationAssistantSettings](https://developer.apple.com/documentation/devicemanagement/migrationassistantsettings.md) (Apple Developer, 2026): Shows an example declaration and reported status items, but does not name this process.
3. [Managed Migration Assistant: Mac-to-Mac migration with Fleet](https://fleetdm.com/guides/managed-migration-assistant-mac-to-mac-migration-with-fleet) (Fleet): Explains the unknown declaration type error on older Macs and other limits. Does not name this process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss MigrationSubscriber

Seen it use too much CPU, or know what is missing here? [Open an issue about MigrationSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MigrationSubscriber%3A%20&process=MigrationSubscriber) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MigrationSubscriber%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/migrationsubscriber.md)
