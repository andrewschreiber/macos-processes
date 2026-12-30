---
name: "ScreenSharingLiveActivityAgent"
summary: "Shows the logged-in user one or more Live Activities when the screen is being observed through screen sharing."
summary_basis: documented
path: "/System/Library/CoreServices/RemoteManagement/ScreenSharingLiveActivityAgent.app/Contents/MacOS/ScreenSharingLiveActivityAgent"
kind: agent
launchd_labels: ["com.apple.screensharing.liveactivityextra"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ScreenSharingLiveActivityAgent

Shows the logged-in user one or more Live Activities when the screen is being observed through screen sharing.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Screen Sharing, Live Activities |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ScreenSharingLiveActivityAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenSharingLiveActivityAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenSharingLiveActivityAgent%3A%20&process=ScreenSharingLiveActivityAgent) |

## What it does

Its man page does not describe it as the service that carries the session, and says not to run the command directly. It is a sandboxed per-user launchd agent, com.apple.screensharing.liveactivityextra, in the RemoteManagement folder of CoreServices, and uses the ActivityKit framework.

**History.** The macOS 27.3 man page is dated October 28, 2025; no source was found for the first macOS release that included it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.screensharing.ScreenSharingLiveActivityAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/RemoteManagement/ScreenSharingLiveActivityAgent.app/Contents/MacOS/ScreenSharingLiveActivityAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Live Activity showing that the screen is being observed would probably not appear. The effect on the session itself is not known. (inferred)

**Supported way to turn it off.** System Settings \> General \> Sharing \> Screen Sharing. Turning this off stops other computers from connecting through Screen Sharing; no switch for the indicator alone was found.

## Why it gets busy

**Normal or not?** The man page does not say whether it also runs when nobody is observing, so its presence alone does not prove an active session.

## What it can reach

- **Entitlements:** 20, among them private user data (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.screensharing.liveactivityextra`.
- **Network:** Its sandbox entitlements allow outgoing and incoming connections, but no source was found that says what it connects to.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contactsui`

**Network and iCloud:** `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `application-identifier`, `com.apple.developer.ActivityKit.pushToStart`, `com.apple.private.activitykit.ephemeralActivityRequester`, `com.apple.private.activitykit.unboundedActivityRequester`, `com.apple.private.menubar.disable-user-hiding`, `com.apple.private.sessionkit.bypassAuthorizationUI`, `com.apple.private.sessionkit.custom-platter-target`, `com.apple.private.sessionkit.listener`, `com.apple.private.sessionkit.permitMultipleProcessInputs`, `com.apple.private.sessionkit.presentationAssertionRequester`, `com.apple.private.sessionkit.remoteActivityAccessor`, `com.apple.private.sessionkit.sessionRequest`, `com.apple.private.suggestions.contacts`, `com.apple.security.app-sandbox`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.screensharing.liveactivityextra` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.screensharing.liveactivityextra.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- Why it gets busy
- Fixes specific to this process
- Its files on disk

## Discuss ScreenSharingLiveActivityAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about ScreenSharingLiveActivityAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenSharingLiveActivityAgent%3A%20&process=ScreenSharingLiveActivityAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenSharingLiveActivityAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/screensharingliveactivityagent.md)
