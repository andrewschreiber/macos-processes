---
name: "enhancedloggingd"
summary: "Collects diagnostic files for Apple Support and, on macOS 27, runs log collection sessions that organizations start for AppleCare cases."
summary_basis: documented
path: "/usr/libexec/enhancedloggingd"
kind: agent
launchd_labels: ["com.apple.enhancedloggingd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# enhancedloggingd

Collects diagnostic files for Apple Support and, on macOS 27, runs log collection sessions that organizations start for AppleCare cases.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple Support and AppleCare cases, Enhanced log collection through device management, Enhanced Logging app |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about enhancedloggingd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22enhancedloggingd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=enhancedloggingd%3A%20&process=enhancedloggingd) |

## What it does

This launchd agent runs as the logged-in user, with Mach services that include bug session status and file uploads. In a published test on macOS 27, mdmclient received the management command, then enhancedloggingd ran the session and posted the consent request.

**History.** The man page is dated March 14, 2025. The device management commands to start and cancel enhanced log collection arrived with macOS 27 and require a supervised Mac.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.enhancedloggingd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/enhancedloggingd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Enhanced log collection for an AppleCare case would probably fail. ([inferred](https://intuneirl.com/trigger-enhanced-log-collection-on-macos-27-with-intune-tokens-logs-and-fixes/))

## Why it gets busy

- An active enhanced log collection session is collecting, compressing and uploading logs. ([reported](https://intuneirl.com/trigger-enhanced-log-collection-on-macos-27-with-intune-tokens-logs-and-fixes/))

**Normal or not?** A managed session on a Mac needs an AppleCare token and the user's consent to both collection and upload; you can decline either. If a request is unexpected, ask your IT team whether an AppleCare case is open.

## What you can do

- If session setup fails and the log shows a request that failed with status 400, check the AppleCare token for typing errors or stray spaces, then ask AppleCare for a new one. **Risk:** None known for the Mac; the AppleCare case waits for a valid token. ([reported](https://intuneirl.com/trigger-enhanced-log-collection-on-macos-27-with-intune-tokens-logs-and-fixes/))
- To stop an active managed session, the administrator can send the Cancel Enhanced Log Collection command from the device management service. **Risk:** AppleCare may not get the logs it asked for. ([documented](https://developer.apple.com/documentation/devicemanagement/trigger-enhanced-log-collection-command.md))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceWillow`.
- **Entitlements:** 19, among them private user data (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.enhancedloggingd.bug-session-status.xpc`, `com.apple.enhancedloggingd.file-uploader.xpc`, `com.apple.enhancedloggingd.xpc`.
- **Network:** Apple says finished logs are uploaded to Apple and attached to the AppleCare ticket. In one test with Apple's test tokens, session events went to a CloudKit container through gateway.icloud.com; the tester could not tell which Apple host receives a real log bundle.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Network and iCloud:** `com.apple.developer.icloud-services`, `com.apple.private.cloudkit.setEnvironment`

**Other:** `application-identifier`, `com.apple.EnhancedLoggingState.client`, `com.apple.appletv.pbs.bulletin-service-access`, `com.apple.authkit.client.internal`, `com.apple.developer.homekit`, `com.apple.developer.homekit.background-mode`, `com.apple.diagnosticextensionsd.xpcclient`, `com.apple.duet.activityscheduler.allow`, `com.apple.homekit.private-spi-access`, `com.apple.private.followup`, `com.apple.private.homekit`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

## launchd jobs

- `com.apple.enhancedloggingd` (agent): `/System/Library/LaunchAgents/com.apple.enhancedloggingd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Trigger Enhanced Log Collection on macOS 27 with Intune: Tokens, Logs and Fixes](https://intuneirl.com/trigger-enhanced-log-collection-on-macos-27-with-intune-tokens-logs-and-fixes/) (Intune - In Real Life, 2026-10-07): Follows a test session through the Mac's logs, with processes, prompts and errors.
2. [Trigger Enhanced Log Collection](https://developer.apple.com/documentation/devicemanagement/trigger-enhanced-log-collection-command.md) (Apple Developer): Apple's reference for the command, consent modes, status items and test tokens.
3. [Apple Platform Deployment: log collection](https://support.apple.com/guide/deployment/dep7f0830442/web) (Apple Support): Apple's administrator guide, with support agreement and token requirements.
4. [Device Action: Enhanced Log Collection - Microsoft Intune](https://learn.microsoft.com/en-us/intune/device-management/actions/apple-enhanced-logging) (Microsoft Learn, 2026-08-27): How to start, cancel and monitor a collection from Intune, with required permissions.
5. [Apple @ Work: Remote AppleCare log collection is one of the most underrated updates in macOS 27](https://9to5mac.com/2026/10/10/apple-work-remote-applecare-log-collection-is-one-of-the-most-useful-behind-the-scenes-updates-in-macos-27/) (9to5Mac, 2026-10-10): Covers support log collection before macOS 27 and why the change helps IT teams.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss enhancedloggingd

Seen it use too much CPU, or know what is missing here? [Open an issue about enhancedloggingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=enhancedloggingd%3A%20&process=enhancedloggingd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22enhancedloggingd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/enhancedloggingd.md)
