---
name: "LaunchPolicyAlertAgent"
summary: "Shows the alert that your organization has blocked an app or binary on a managed Mac."
summary_basis: reported
path: "/System/Library/CoreServices/DeviceManagementClient/LaunchPolicyAlertAgent.app/Contents/MacOS/LaunchPolicyAlertAgent"
kind: agent
launchd_labels: ["com.apple.devicemanagementclient.alertagent"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# LaunchPolicyAlertAgent

Shows the alert that your organization has blocked an app or binary on a managed Mac.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | App and binary allow and deny lists set by an organization, Declarative device management, Supervised Macs |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about LaunchPolicyAlertAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22LaunchPolicyAlertAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=LaunchPolicyAlertAgent%3A%20&process=LaunchPolicyAlertAgent) |

## What it does

Apple documents the feature and its alert, but the Apple pages checked do not name this process. Its entitlements also give it access to background task management data, and no source found explains why.

**History.** Apple lists the app settings configuration behind these alerts as available from macOS 27.0; no source found says when this process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.devicemanagementclient.alertagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/DeviceManagementClient/LaunchPolicyAlertAgent.app/Contents/MacOS/LaunchPolicyAlertAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The alert would probably not appear, but the block would probably still apply, because managedeventsd makes that decision. ([inferred](https://intuneirl.com/wdac-for-macos-app-control-on-macos-27-with-intune/))

## Why it gets busy

- A user opens an app or binary that the organization's policy denies. ([reported](https://intuneirl.com/wdac-for-macos-app-control-on-macos-27-with-intune/))

**Normal or not?** On a supervised Mac with an app policy, its activity should follow a denied launch. In one test, the log showed a \\"DENIED exec\\" line from managedeventsd, then \\"Showing alert for\\" from this agent.

## What you can do

- If an app you need is blocked, ask the administrator to review the policy. An allow list needs a rule with the binary's Team ID or CDHash, and a deny rule wins over an allow rule. **Risk:** A broad rule, such as a whole Team ID, allows more software. ([documented](https://developer.apple.com/documentation/devicemanagement/allowing-and-denying-apps-and-binaries.md))
- To find what was blocked, an administrator can search the unified log with log show for the category LaunchPolicy and the word DENIED, which gives the process ID and binary path. **Risk:** Changes nothing, but the output can reveal which software the user runs. ([reported](https://intuneirl.com/wdac-for-macos-app-control-on-macos-27-with-intune/))
- If a new policy blocks too much, the administrator can unassign it in the device management service and sync the Mac. **Risk:** No app control from that policy until a corrected one is assigned. ([reported](https://intuneirl.com/wdac-for-macos-app-control-on-macos-27-with-intune/))

## What it can reach

- **Entitlements:** 3, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.devicemanagementclient.alertagent`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.backgroundtaskmanagement`

**Other:** `com.apple.private.backgroundtaskmanagement.manage`, `com.apple.security.files.user-selected.read-only`

</details>

## Management profile keys

- `com.apple.configuration.app.settings: Allowed.DeniedBinaries`: Stops listed binaries from launching, quits running ones, and alerts the user. Needs a supervised Mac with macOS 27. ([source](https://developer.apple.com/documentation/devicemanagement/allowing-and-denying-apps-and-binaries.md))
- `com.apple.configuration.app.settings: Allowed.AllowedBinaries`: Lets only listed and essential system binaries run; others are stopped from launching and quit if running. ([source](https://developer.apple.com/documentation/devicemanagement/allowing-and-denying-apps-and-binaries.md))
- `com.apple.configuration.app.settings: Allowed.AlwaysAllowManagedApps`: Automatically allows managed apps when AllowedBinaries is also set; has no effect alone. ([source](https://developer.apple.com/documentation/devicemanagement/allowing-and-denying-apps-and-binaries.md))

## launchd jobs

- `com.apple.devicemanagementclient.alertagent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.devicemanagementclient.alertagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [WDAC for macOS? App Control on macOS 27 with Intune](https://intuneirl.com/wdac-for-macos-app-control-on-macos-27-with-intune/) (Intune - In Real Life, 2026-10-01): Names this process in real logs and traces a block from decision to alert.
2. [Allowing and denying apps and binaries](https://developer.apple.com/documentation/devicemanagement/allowing-and-denying-apps-and-binaries.md) (Apple Developer, 2026): Shows how to write rules and read signing details with codesign, without naming this process.
3. [Allow and deny apps and binaries on Apple devices](https://support.apple.com/en-mt/guide/deployment/dep001044b08/1/web/1.0) (Apple Support): Apple's explanation of the decision steps and built-in core policy, without naming this process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss LaunchPolicyAlertAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about LaunchPolicyAlertAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=LaunchPolicyAlertAgent%3A%20&process=LaunchPolicyAlertAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22LaunchPolicyAlertAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/launchpolicyalertagent.md)
