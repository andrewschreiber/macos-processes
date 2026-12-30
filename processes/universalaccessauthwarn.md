---
name: "universalAccessAuthWarn"
summary: "Shows the alert that an app would like to control this computer using accessibility features, and, per developer logs, the Screen Recording alert."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/UniversalAccess.framework/Versions/A/Resources/universalAccessAuthWarn.app/Contents/MacOS/universalAccessAuthWarn"
kind: agent
launchd_labels: ["com.apple.universalaccessAuthWarn"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# universalAccessAuthWarn

Shows the alert that an app would like to control this computer using accessibility features, and, per developer logs, the Screen Recording alert.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/universalaccessauthwarn)

## Why it gets busy

- An app without Accessibility permission checks for it, which started the process in one report on macOS 26. ([github.com](https://github.com/rome-os/rome/issues/3038), reported)
- An app or its child processes keep asking while the permission is missing; one developer traced bursts of 4 to 12 prompts to this. ([github.com](https://github.com/unlaboredlabs/fleetd/pull/1340), reported)
- Several processes of one app ask separately, so alerts queue up and can stay on screen after access is granted. ([github.com](https://github.com/rome-os/rome/pull/3093), reported)

**Normal or not?** Apple says an alert is expected when a third-party app tries to control the Mac through accessibility features. Repeated alerts for one app have been traced to that app asking again.

## What you can do

- If you do not know the app or do not want to give it access now, click Deny. **Risk:** The app gets no access until you allow it in System Settings \> Privacy & Security \> Accessibility. ([support.apple.com](https://support.apple.com/guide/mac-help/mh43185/mac), documented)
- If you trust the app, review its access in System Settings \> Privacy & Security \> System & App Protection Override. From macOS 27.3, some apps can be limited to chosen apps. **Risk:** System & App Protection Override can let the app control the Mac, see every window, capture keystrokes and reach protected data. Limit it to chosen apps where offered. ([support.apple.com](https://support.apple.com/en-au/149699), documented)
- If alerts for one app keep coming back, update it or report it to its developer; repeated requests have been fixed in the requesting app. **Risk:** Little, but alerts can continue until the app is fixed. ([github.com](https://github.com/unlaboredlabs/fleetd/pull/1340), reported)

## Is universalAccessAuthWarn a virus?

The genuine universalAccessAuthWarn is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessibility.universalAccessAuthWarn"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/UniversalAccess.framework/Versions/A/Resources/universalAccessAuthWarn.app/Contents/MacOS/universalAccessAuthWarn`.

## Can I disable universalAccessAuthWarn?

- An open alert closes; in one CI test on macOS 26 the stored permission did not change. ([github.com](https://github.com/ui-test-actions/ui-test-actions/pull/129), reported)
- Apps that ask for Accessibility access would probably show no system alert, so the user would have to add them in System Settings by hand. (inferred)

## What does universalAccessAuthWarn do?

Developer logs show this launchd agent, run as the logged-in user, opening the alert after the privacy service tccd hands it a permission request. Its private entitlements let it read and change privacy (TCC) permission records, and the alert names the app or helper that made the request.

**Starts.** On demand.

**Connected with.** Accessibility permission alerts for apps, Screen Recording permission alerts, System Settings \> Privacy & Security, Apps that control the Mac, such as automation, remote control and window tools.

**History.** No source found says when it first appeared. In macOS 27.3, Apple split Device Control and Data Access into System & App Protection Override and Accessibility, and some developers report that the prompt call shows no alert there.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 4, among them private user data (3), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.universalaccessAuthWarn`.

<details><summary>All 4 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.check-by-audit-token`

**Protected system storage**

- `com.apple.private.security.storage.universalaccess`

</details>

## Management profile keys

- `com.apple.configuration.app.settings: Privacy > PermissionDefaults`: On supervised Macs with macOS 27 or later, suggests privacy permissions for an app in one consent prompt (Allow or Not Now). It does not control this process directly. ([source](https://developer.apple.com/documentation/devicemanagement/appsettings.md))

## launchd jobs

- `com.apple.universalaccessAuthWarn` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.universalaccessAuthWarn.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Close the macOS runner agent's Accessibility Access alert unanswered (\#126)](https://github.com/ui-test-actions/ui-test-actions/pull/129) (GitHub, 2026-12-11): What happens to the alert and stored permission when the process ends, for CI jobs on macOS runners.
2. [fix(computer-use): stop Accessibility alerts piling up after the grant](https://github.com/rome-os/rome/pull/3093) (GitHub, 2026-12-06): Why alerts can stay on screen after access is granted, and how the app was changed.
3. [computer-use: the launch-time permission probe leaves a macOS Accessibility alert before anyone uses Computer Use](https://github.com/rome-os/rome/issues/3038) (GitHub, 2026-12-04): Reproduced case of an app's launch check starting the process before any user action.
4. [macOS: Screen Recording prompt is never shown on the first remote desktop session](https://web.archive.org/web/20261209000832/https://github.com/Ylianst/MeshAgent/issues/466) (GitHub, 2026-11-05, archived copy): Log excerpts show why a second, simultaneous permission request gets no alert.
5. [Close the Mac Accessibility guide by itself and drop the system alert](https://github.com/nauroman/arrowkeys/pull/13) (GitHub, 2026-11-24): Unified log shows the process re-listing an app in the privacy database after a reset.

## What is missing

A supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about universalAccessAuthWarn](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=universalAccessAuthWarn%3A%20&process=universalAccessAuthWarn) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22universalAccessAuthWarn%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
