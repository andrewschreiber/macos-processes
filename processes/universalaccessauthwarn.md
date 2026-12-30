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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Accessibility permission alerts for apps, Screen Recording permission alerts, System Settings \> Privacy & Security, Apps that control the Mac, such as automation, remote control and window tools |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about universalAccessAuthWarn](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22universalAccessAuthWarn%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=universalAccessAuthWarn%3A%20&process=universalAccessAuthWarn) |

## What it does

Developer logs show this launchd agent, run as the logged-in user, opening the alert after the privacy service tccd hands it a permission request. Its private entitlements let it read and change privacy (TCC) permission records, and the alert names the app or helper that made the request.

**History.** No source found says when it first appeared. In macOS 27.3, Apple split Device Control and Data Access into System & App Protection Override and Accessibility, and some developers report that the prompt call shows no alert there.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessibility.universalAccessAuthWarn"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/UniversalAccess.framework/Versions/A/Resources/universalAccessAuthWarn.app/Contents/MacOS/universalAccessAuthWarn`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- An open alert closes; in one CI test on macOS 26 the stored permission did not change. ([reported](https://github.com/ui-test-actions/ui-test-actions/pull/129))
- Apps that ask for Accessibility access would probably show no system alert, so the user would have to add them in System Settings by hand. (inferred)

## Why it gets busy

- An app without Accessibility permission checks for it, which started the process in one report on macOS 26. ([reported](https://github.com/rome-os/rome/issues/3038))
- An app or its child processes keep asking while the permission is missing; one developer traced bursts of 4 to 12 prompts to this. ([reported](https://github.com/unlaboredlabs/fleetd/pull/1340))
- Several processes of one app ask separately, so alerts queue up and can stay on screen after access is granted. ([reported](https://github.com/rome-os/rome/pull/3093))

**Normal or not?** Apple says an alert is expected when a third-party app tries to control the Mac through accessibility features. Repeated alerts for one app have been traced to that app asking again.

## What you can do

- If you do not know the app or do not want to give it access now, click Deny. **Risk:** The app gets no access until you allow it in System Settings \> Privacy & Security \> Accessibility. ([documented](https://support.apple.com/guide/mac-help/mh43185/mac))
- If you trust the app, review its access in System Settings \> Privacy & Security \> System & App Protection Override. From macOS 27.3, some apps can be limited to chosen apps. **Risk:** System & App Protection Override can let the app control the Mac, see every window, capture keystrokes and reach protected data. Limit it to chosen apps where offered. ([documented](https://support.apple.com/en-au/149699))
- If alerts for one app keep coming back, update it or report it to its developer; repeated requests have been fixed in the requesting app. **Risk:** Little, but alerts can continue until the app is fixed. ([reported](https://github.com/unlaboredlabs/fleetd/pull/1340))

## What it can reach

- **Entitlements:** 4, among them private user data (3), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.universalaccessAuthWarn`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.access.modify`, `com.apple.private.tcc.manager.access.read`, `com.apple.private.tcc.manager.check-by-audit-token`

**Protected system storage:** `com.apple.private.security.storage.universalaccess`

</details>

## Management profile keys

- `com.apple.configuration.app.settings: Privacy > PermissionDefaults`: On supervised Macs with macOS 27 or later, suggests privacy permissions for an app in one consent prompt (Allow or Not Now). It does not control this process directly. ([source](https://developer.apple.com/documentation/devicemanagement/appsettings.md))

## launchd jobs

- `com.apple.universalaccessAuthWarn` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.universalaccessAuthWarn.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Close the macOS runner agent's Accessibility Access alert unanswered (\#126)](https://github.com/ui-test-actions/ui-test-actions/pull/129) (GitHub, 2026-12-11): What happens to the alert and stored permission when the process ends, for CI jobs on macOS runners.
2. [fix(computer-use): stop Accessibility alerts piling up after the grant](https://github.com/rome-os/rome/pull/3093) (GitHub, 2026-12-06): Why alerts can stay on screen after access is granted, and how the app was changed.
3. [computer-use: the launch-time permission probe leaves a macOS Accessibility alert before anyone uses Computer Use](https://github.com/rome-os/rome/issues/3038) (GitHub, 2026-12-04): Reproduced case of an app's launch check starting the process before any user action.
4. [macOS: Screen Recording prompt is never shown on the first remote desktop session](https://web.archive.org/web/20261209000832/https://github.com/Ylianst/MeshAgent/issues/466) (GitHub, 2026-11-05, archived copy): Log excerpts show why a second, simultaneous permission request gets no alert.
5. [Close the Mac Accessibility guide by itself and drop the system alert](https://github.com/nauroman/arrowkeys/pull/13) (GitHub, 2026-11-24): Unified log shows the process re-listing an app in the privacy database after a reset.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss universalAccessAuthWarn

Seen it use too much CPU, or know what is missing here? [Open an issue about universalAccessAuthWarn](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=universalAccessAuthWarn%3A%20&process=universalAccessAuthWarn) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22universalAccessAuthWarn%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/universalaccessauthwarn.md)
