---
name: "ManagedSettingsSubscriber"
summary: "Probably applies certain settings from an organization's device management service, such as Math and Calculator settings in a macOS Sequoia log."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ManagedSettingsSubscriber.xpc/Contents/MacOS/ManagedSettingsSubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ManagedSettingsSubscriber

Probably applies certain settings from an organization's device management service, such as Math and Calculator settings in a macOS Sequoia log.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Declarative device management, Calculator, Math Notes |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about ManagedSettingsSubscriber](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ManagedSettingsSubscriber%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ManagedSettingsSubscriber%3A%20&process=ManagedSettingsSubscriber) |

## What it does

This XPC service in Apple's private RemoteManagement framework has private entitlements to act as a remote management subscriber and apply managed settings. The Sequoia log shows it running ManagedSettingsApplicator in user scope and lists only the type com.apple.configuration.math.settings; newer macOS versions may add others, but no source found confirms that.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.ManagedSettingsSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ManagedSettingsSubscriber.xpc/Contents/MacOS/ManagedSettingsSubscriber`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Managed Math and Calculator settings would probably not be applied or updated for the user. (inferred)

## Why it gets busy

**Normal or not?** In a macOS Sequoia log, it fetched an empty list of math settings configurations and finished in under a second, so its presence alone does not show that such a setting is in force.

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.application-identifier`, `com.apple.private.managed-settings.apply`, `com.apple.private.remotemanagement.subscriber`

</details>

## Management profile keys

- `com.apple.configuration.math.settings`: Declaration type, not a profile key. It configures Calculator modes and system math behavior. On macOS 15 or later it needs supervision and applies in user scope. ([source](https://developer.apple.com/documentation/devicemanagement/mathsettings.md))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Reading DDM logging on macOS Sequoia](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/) (Der Flounder, 2025-08-19): Shows how to read device management logs, with sample lines from this process and its sibling subscribers.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss ManagedSettingsSubscriber

Seen it use too much CPU, or know what is missing here? [Open an issue about ManagedSettingsSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ManagedSettingsSubscriber%3A%20&process=ManagedSettingsSubscriber) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ManagedSettingsSubscriber%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/managedsettingssubscriber.md)
