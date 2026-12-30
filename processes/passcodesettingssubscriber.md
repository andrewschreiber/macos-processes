---
name: "PasscodeSettingsSubscriber"
summary: "Probably applies the password rules that an organization sends to a managed Mac through declarative device management."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/PasscodeSettingsSubscriber.xpc/Contents/MacOS/PasscodeSettingsSubscriber"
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

# PasscodeSettingsSubscriber

Probably applies the password rules that an organization sends to a managed Mac through declarative device management.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_rmd, logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Device management (MDM), Declarative device management, Login password requirements, Screen lock timing set by an organization |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about PasscodeSettingsSubscriber](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PasscodeSettingsSubscriber%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PasscodeSettingsSubscriber%3A%20&process=PasscodeSettingsSubscriber) |

## What it does

This XPC service in Apple's private RemoteManagement framework appears in published macOS Sequoia logs as a configuration subscriber plugin, fetching com.apple.configuration.passcode.settings configurations and then running a passcode applicator. Apple documents that type as the declaration for passcode policy, but does not describe this process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.PasscodeSettingsSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/PasscodeSettingsSubscriber.xpc/Contents/MacOS/PasscodeSettingsSubscriber`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.5 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.1 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- New or changed passcode declarations would probably not be applied. (inferred)

## Why it gets busy

- The remote management system processes passcode configurations, in separate passes for device and user scope in published logs. ([reported](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/))

**Normal or not?** In published macOS Sequoia logs, each pass writes \\"starting processing\\" and \\"finished processing\\" lines well under a second apart; a start without a finish would differ from that sample.

## What you can do

- To see what it did, run in Terminal: /usr/bin/log show --predicate 'subsystem=="com.apple.remotemanagementd"' --info --last 10m. Look for PasscodeSettingsSubscriber. **Risk:** Read-only; some values appear as \<private\>. ([reported](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/))
- If the password rules are wrong or cannot be met, the administrator should review the passcode declaration in the device management service, above all any custom regular expression. **Risk:** Changes the rules on every Mac that receives the declaration; Apple warns that regular expression mistakes can make a policy impossible to satisfy. ([documented](https://developer.apple.com/documentation/devicemanagement/passcodesettings.md))

## What it can reach

- **Entitlements:** 4, among them credentials and keys (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Credentials and keys:** `keychain-access-groups`

**Other:** `com.apple.application-identifier`, `com.apple.private.managedclient.configurationprofiles.installsource`, `com.apple.private.remotemanagement.subscriber`

</details>

## Management profile keys

- `com.apple.configuration.passcode.settings: MinimumLength`: Sets the minimum password length, from 0 to 16 characters. This declaration type needs macOS 13 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/passcode.settings.yaml))
- `com.apple.configuration.passcode.settings: MaximumInactivityInMinutes`: Sets the longest idle time before the device locks, translated into screen saver settings on macOS. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/passcode.settings.yaml))
- `com.apple.configuration.passcode.settings: ChangeAtNextAuth`: Forces a password reset at the next authentication, for all users in system scope. Needs macOS 13.1 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/passcode.settings.yaml))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Reading DDM logging on macOS Sequoia](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/) (Der Flounder, 2025-08-19): Shows full log output of this process and the commands to collect it.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss PasscodeSettingsSubscriber

Seen it use too much CPU, or know what is missing here? [Open an issue about PasscodeSettingsSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PasscodeSettingsSubscriber%3A%20&process=PasscodeSettingsSubscriber) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PasscodeSettingsSubscriber%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/passcodesettingssubscriber.md)
