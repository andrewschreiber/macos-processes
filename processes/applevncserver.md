---
name: "AppleVNCServer"
summary: "Listens for VNC connections; its man page ties it to screen sharing requests that others send to your Apple Account."
summary_basis: documented
path: "/System/Library/CoreServices/RemoteManagement/AppleVNCServer.bundle/Contents/MacOS/AppleVNCServer"
kind: agent
launchd_labels: ["com.apple.screensharing.MessagesAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AppleVNCServer

Listens for VNC connections; its man page ties it to screen sharing requests that others send to your Apple Account.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Screen Sharing app, Screen sharing requests through an Apple Account |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about AppleVNCServer](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleVNCServer%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleVNCServer%3A%20&process=AppleVNCServer) |

## What it does

The man page says not to run it directly but to sign in to iCloud, so that others can enter your Apple Account in the Screen Sharing app. The launchd job com.apple.screensharing.MessagesAgent runs it as the logged-in user, with entitlements for screen capture without a prompt, screen control and video conferencing.

**History.** A 2008 Apple Community thread already names it. The macOS 27.3 man page is dated November 2, 2016.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AppleVNCServer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/RemoteManagement/AppleVNCServer.bundle/Contents/MacOS/AppleVNCServer`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably screen sharing requests sent to your Apple Account, as the man page describes. (inferred)

**Supported way to turn it off.** System Settings \> General \> Sharing \> Screen Sharing. Apple says other computers cannot connect while it is off; no source found says whether the process then stops.

## Why it gets busy

- An active screen sharing session. A 2008 Apple Community thread reports 90 to 100 percent processor use, which may not apply to current macOS. ([reported](https://web.archive.org/web/20261120161409/https://discussions.apple.com/thread/1272891), not rechecked)

## What you can do

- For unwanted requests, open the Screen Sharing app's settings. Use "Allow screen sharing requests from" to accept only your contacts, or add specific Apple Accounts to the block list. **Risk:** People outside your contacts, or on the block list, can no longer send requests. ([documented](https://support.apple.com/guide/mac-help/share-the-screen-of-another-mac-mh14066/mac))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, sending keyboard and mouse events, screen recording.
- **Entitlements:** 43, among them private user data (2), protected system storage (1), kernel and hardware (3), Network and iCloud (7). They show what it may do, not what it does.
- **Mach services:** `com.apple.screensharing.MessagesAgent`.
- **Network:** Its entitlements allow incoming and outgoing connections, Apple push connections and use of Apple's identity service. No source found lists its ports or servers.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contactsui`, `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.universalaccess`

**Kernel and hardware:** `com.apple.private.hid.client.admin`, `com.apple.private.hid.client.event-dispatch`, `com.apple.private.iokit.assertonlidclose`

**Network and iCloud:** `com.apple.private.aps-client-cert-access`, `com.apple.private.aps-connection-initiate`, `com.apple.private.ids.identityservicesd`, `com.apple.private.ids.idquery-cache`, `com.apple.private.ids.idsquery`, `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `com.apple.developer.notificationcenter-identifiers`, `com.apple.private.SkyLight.displaycontrol`, `com.apple.private.SkyLight.screencapturedirect`, `com.apple.private.ac`, `com.apple.private.accessibility.copyVoiceOverInfo`, `com.apple.private.accessibility.sendVoiceOverCommand`, `com.apple.private.accessibility.visuals`, `com.apple.private.audio.notification-wake-audio`, `com.apple.private.communicationsfilter`, `com.apple.private.coreservices.useractivityd.sharedpasteboard`, `com.apple.private.imcore.imremoteurlconnection`, `com.apple.private.logind.spi`, `com.apple.private.notificationcenter-system`, `com.apple.private.notificationcenterui.alerts`, `com.apple.private.opendirectory.GetAuthenticationData`, `com.apple.private.screencapturekit.noprompt`, `com.apple.private.screencapturekit.systemRecording`, `com.apple.private.screensharing.screenControl`, `com.apple.private.suggestions`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.distributed-notification`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.telephonyutilities.callservicesd`, `com.apple.videoconference.allow-conferencing`

</details>

## launchd jobs

- `com.apple.screensharing.MessagesAgent` (agent): `/System/Library/LaunchAgents/com.apple.screensharing.MessagesAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Its files on disk

## Discuss AppleVNCServer

Seen it use too much CPU, or know what is missing here? [Open an issue about AppleVNCServer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleVNCServer%3A%20&process=AppleVNCServer) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleVNCServer%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/applevncserver.md)
