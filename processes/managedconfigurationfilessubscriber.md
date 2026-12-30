---
name: "ManagedConfigurationFilesSubscriber"
summary: "Probably applies an organization's configuration files for services such as sshd and sudo, and its background tasks, to a managed Mac."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ManagedConfigurationFilesSubscriber.xpc/Contents/MacOS/ManagedConfigurationFilesSubscriber"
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

# ManagedConfigurationFilesSubscriber

Probably applies an organization's configuration files for services such as sshd and sudo, and its background tasks, to a managed Mac.

macOS 14, 15, 26, 27 · Macs and VMs · XPC service, runs as \_rmd

[Web page with charts](https://usesour.com/docs/macos/managedconfigurationfilessubscriber)

## Why it gets busy

- Probably when a service configuration files declaration is applied or updated: Apple says the device downloads a zip archive and expands it into a service-specific location. ([developer.apple.com](https://developer.apple.com/documentation/devicemanagement/servicesconfigurationfiles.md), inferred)
- Probably when a background tasks declaration changes: Apple says the device kills and restarts the associated running tasks. ([developer.apple.com](https://developer.apple.com/documentation/devicemanagement/servicesbackgroundtasks.md), inferred)

## What you can do

- If a managed service file has no effect, have the MDM admin check the service identifier and zip layout. SimpleMDM says a wrong one can show as installed but not work. **Risk:** Managed files override built-in settings; a wrong one may change how sshd, sudo or PAM behaves. ([simplemdm.com](https://simplemdm.com/blog/how-to-configure-service-configuration-files/), reported)

## Is ManagedConfigurationFilesSubscriber a virus?

The genuine ManagedConfigurationFilesSubscriber is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.ManagedConfigurationFilesSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ManagedConfigurationFilesSubscriber.xpc/Contents/MacOS/ManagedConfigurationFilesSubscriber`.

## Can I disable ManagedConfigurationFilesSubscriber?

- Probably, service configuration files from the MDM server would not be applied, updated or removed. (inferred)
- Probably, managed background tasks would not be installed or updated. (inferred)

## What does ManagedConfigurationFilesSubscriber do?

An XPC service in Apple's private RemoteManagement framework, its entitlements mark it as a remote management subscriber and cover ManagedConfigurationFiles storage and background task management. Strings in a binary analyzed in 2025 name both declaration models, but no Apple page found names this process.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Declarative device management (MDM), Managed service configuration files (sshd, sudo, PAM, CUPS, Apache, shells), Managed background tasks (launchd daemons and agents).

**History.** Apple lists the service configuration files declaration from macOS 14.0 and background tasks from macOS 15.0. No source found says when this process first appeared.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 4, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All 4 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.ManagedConfigurationFiles`

**Other**

- `com.apple.application-identifier`
- `com.apple.private.backgroundtaskmanagement.manage`
- `com.apple.private.remotemanagement.subscriber`

</details>

## Files

- `/private/var/db/ManagedConfigurationFiles`: Deployed service configuration files, in a path ending in the service identifier. SimpleMDM calls it tamper-proof. ([source](https://simplemdm.com/blog/how-to-configure-service-configuration-files/))

## Management profile keys

- `com.apple.configuration.services.configuration-files`: Declaration, not a profile key. Delivers a zip archive of configuration files for the service named by ServiceType. Needs macOS 14 or later and supervision. ([source](https://developer.apple.com/documentation/devicemanagement/servicesconfigurationfiles.md))
- `com.apple.configuration.services.background-tasks`: Declaration, not a profile key. Delivers executables, launchd configuration files or both. Needs macOS 15 or later and supervision. ([source](https://developer.apple.com/documentation/devicemanagement/servicesbackgroundtasks.md))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Service Configuration Files: The Superpower We Didn't Realize We Have](https://community.jamf.com/tech-thoughts-180/service-configuration-files-the-superpower-we-didn-t-realize-we-have-58779) (Jamf Community, 2026-08-20): Extending managed files to third-party tools, with storage path, permissions and caveats.
2. [Viewing online file analysis results for 'ManagedConfigurationFilesSubscriber'](https://hybrid-analysis.com/sample/c57f5656d99d49682f458a12c85c304cff2b9ad9a33660d974f18ab476d62424/6897d81f95ae904e390a96ac) (Hybrid Analysis, 2025-08-09): Sandbox report on a copy of this binary: clean verdict and extracted strings.
3. [How to configure service configuration files](https://simplemdm.com/blog/how-to-configure-service-configuration-files/) (SimpleMDM, 2024-05-01): Building the zip, choosing the service identifier and checking the declaration on the Mac.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about ManagedConfigurationFilesSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ManagedConfigurationFilesSubscriber%3A%20&process=ManagedConfigurationFilesSubscriber) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ManagedConfigurationFilesSubscriber%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
