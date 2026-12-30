---
name: "InteractiveLegacyProfilesSubscriber"
summary: "Handles declarative device management's interactive legacy profiles: configuration profiles an organization offers and the user may choose to install."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/InteractiveLegacyProfilesSubscriber.xpc/Contents/MacOS/InteractiveLegacyProfilesSubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# InteractiveLegacyProfilesSubscriber

Handles declarative device management's interactive legacy profiles: configuration profiles an organization offers and the user may choose to install.

macOS 13 to 27 · Macs and VMs · XPC service, runs as \_rmd or logged-in user

[Web page with charts](https://usesour.com/docs/macos/interactivelegacyprofilessubscriber)

## What you can do

- To see what it did, run in Terminal: /usr/bin/log show --predicate 'subsystem=="com.apple.remotemanagementd"' --info --last 10m. Look for lines naming InteractiveLegacyProfilesSubscriber. **Risk:** Only reads logs. Output can contain details of your organization's management setup, so check it before sharing. ([derflounder.wordpress.com](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/), reported)

## Is InteractiveLegacyProfilesSubscriber a virus?

The genuine InteractiveLegacyProfilesSubscriber is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.InteractiveLegacyProfilesSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/InteractiveLegacyProfilesSubscriber.xpc/Contents/MacOS/InteractiveLegacyProfilesSubscriber`.

## Can I disable InteractiveLegacyProfilesSubscriber?

- Optional profiles offered through declarative device management would probably not be presented or applied. (inferred)

## What does InteractiveLegacyProfilesSubscriber do?

An XPC service in Apple's private RemoteManagement framework, it appears in macOS Sequoia logs fetching and processing com.apple.configuration.legacy.interactive in device and user scope. A separate LegacyProfilesSubscriber handles com.apple.configuration.legacy; Apple documents the interactive type for macOS 13 and later.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Declarative device management, Configuration profiles offered by an organization.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.7 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.12 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All 3 entitlements</summary>

**Other**

- `com.apple.application-identifier`
- `com.apple.private.managedclient.configurationprofiles.installsource`
- `com.apple.private.remotemanagement.subscriber`

</details>

## Management profile keys

- `com.apple.configuration.legacy.interactive`: A declaration type, not a profile payload key, specifying an MDMv1 profile the user may choose to download and install. Apple's page does not name this process. ([source](https://developer.apple.com/documentation/devicemanagement/legacyinteractiveprofile.md))

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about InteractiveLegacyProfilesSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=InteractiveLegacyProfilesSubscriber%3A%20&process=InteractiveLegacyProfilesSubscriber) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22InteractiveLegacyProfilesSubscriber%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
