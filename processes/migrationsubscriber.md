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

macOS 26, 27 · Macs and VMs · XPC service, runs as \_rmd

[Web page with charts](https://usesour.com/docs/macos/migrationsubscriber)

## Is MigrationSubscriber a virus?

The genuine MigrationSubscriber is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.MigrationSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/MigrationSubscriber.xpc/Contents/MacOS/MigrationSubscriber`.

## Can I disable MigrationSubscriber?

- Probably the organization's Migration Assistant settings, such as required and excluded folders, would not apply during setup of a new Mac. (inferred)

## What does MigrationSubscriber do?

It is an XPC service in Apple's private RemoteManagement framework, with entitlements marking it as a remote management subscriber and a client of the system migration daemon. No source found names the process, so its link to Apple's documented Migration Assistant declaration is a deduction.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Migration Assistant, Setup Assistant, Device management (MDM), Automated Device Enrollment.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All 3 entitlements</summary>

**Other**

- `com.apple.application-identifier`
- `com.apple.private.remotemanagement.subscriber`
- `com.apple.private.systemmigration.daemonclient`

</details>

## Management profile keys

- `com.apple.configuration.migration-assistant.settings`: Configures Migration Assistant during Setup Assistant. Needs macOS 26.4 or later and supervision. Its link to this process is inferred. ([source](https://developer.apple.com/documentation/devicemanagement/migrationassistantsettings.md))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Managed Migration Assistant for macOS](https://support.apple.com/guide/deployment/dep4f861792f/web) (Apple Platform Deployment, 2026-03-24): Lists requirements, connection options and reporting for managed migration. Does not name this process.
2. [MigrationAssistantSettings](https://developer.apple.com/documentation/devicemanagement/migrationassistantsettings.md) (Apple Developer, 2026): Shows an example declaration and reported status items, but does not name this process.
3. [Managed Migration Assistant: Mac-to-Mac migration with Fleet](https://fleetdm.com/guides/managed-migration-assistant-mac-to-mac-migration-with-fleet) (Fleet): Explains the unknown declaration type error on older Macs and other limits. Does not name this process.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about MigrationSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MigrationSubscriber%3A%20&process=MigrationSubscriber) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MigrationSubscriber%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
