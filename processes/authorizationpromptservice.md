---
name: "AuthorizationPromptService"
summary: "Probably shows the prompts asking whether an app may use protected data or features, for the privacy system (TCC)."
summary_basis: inferred
path: "/System/Library/CoreServices/AuthorizationPromptService.app/Contents/MacOS/AuthorizationPromptService"
kind: angel
launchd_labels: ["com.apple.tcc.AuthorizationPromptService"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AuthorizationPromptService

Probably shows the prompts asking whether an app may use protected data or features, for the privacy system (TCC).

| | |
|---|---|
| Kind | angel |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | App permission prompts, System Settings \> Privacy & Security |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about AuthorizationPromptService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AuthorizationPromptService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AuthorizationPromptService%3A%20&process=AuthorizationPromptService) |

## What it does

Its launchd job runs as the logged-in user and offers one Mach service, com.apple.tcc.AuthorizationPromptService; its entitlements cover managing TCC, loading prompt icons, reading managed TCC settings and authorizing apps for location. A third-party developer who read program strings on macOS 27.2.1 lists it as owner of the privacy service's own prompt window, but lists UserNotificationCenter for camera, microphone, screen and audio recording alerts, so it may not draw every privacy prompt.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.tcc.AuthorizationPromptService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/AuthorizationPromptService.app/Contents/MacOS/AuthorizationPromptService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably some permission prompts would not appear, so the requesting app could wait or go without access. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, `kTCCServiceBluetoothAlways`, camera, microphone, all files (Full Disk Access).
- **Entitlements:** 24, among them private user data (5), protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.tcc.AuthorizationPromptService`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.icons_for_prompts`, `com.apple.private.tcc.managed-tccs`, `com.apple.private.tcc.manager`, `com.apple.tcc.remote-authorization-prompt`

**Protected system storage:** `com.apple.rootless.storage.remotemanagementd`

**Network and iCloud:** `com.apple.private.networkextension.configuration`

**Other:** `com.apple.QuartzCore.secure-mode`, `com.apple.appletv.pbs.user-presentation-service-access`, `com.apple.frontboard.launchapplications`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.locationd.authorizeapplications`, `com.apple.locationd.effective_bundle`, `com.apple.managedconfiguration.profiled.get`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.managed-settings.effective-read`, `com.apple.runningboard.assertions.angeltarget`, `com.apple.security.app-sandbox`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.files.user-selected.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.springboard.remote-alert`

</details>

## Management profile keys

- `com.apple.TCC.configuration-profile-policy`: Manages app privacy permissions on enrolled Macs; Apple's page does not name this process. ([source](https://support.apple.com/guide/deployment/dep38df53c2a/web))

## launchd jobs

- `com.apple.tcc.AuthorizationPromptService` (angel): `/System/Library/LaunchAngels/com.apple.tcc.AuthorizationPromptService.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Safety: refuse every macOS permission prompt, and tccutil as dangerous text](https://github.com/TurtleByte-IN/flyhigh/pull/20) (GitHub, 2026-12-17): Lists which process owns which permission prompt, from program strings, not tested on real prompts.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss AuthorizationPromptService

Seen it use too much CPU, or know what is missing here? [Open an issue about AuthorizationPromptService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AuthorizationPromptService%3A%20&process=AuthorizationPromptService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AuthorizationPromptService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/authorizationpromptservice.md)
