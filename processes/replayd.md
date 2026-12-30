---
name: "replayd"
summary: "Runs ReplayKit's capture, recording and broadcast features, and serves apps that capture the screen with ScreenCaptureKit."
summary_basis: documented
path: "/usr/libexec/replayd"
kind: agent
launchd_labels: ["com.apple.replayd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# replayd

Runs ReplayKit's capture, recording and broadcast features, and serves apps that capture the screen with ScreenCaptureKit.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/replayd)

## Why it gets busy

- Window switchers with live thumbnails. AltTab users reported replayd memory growing from megabytes to several gigabytes over hours or days. ([github.com](https://github.com/lwouis/alt-tab-macos/issues/4194), reported)
- The BetterTouchTool Notch Bar. One user on macOS 26.4.1 saw replayd reach about 6 GB until the Notch Bar was turned off. ([community.folivora.ai](https://community.folivora.ai/t/btt-cause-replayd-memory-usage-to-continiously-grow/46936), reported)
- Several apps or processes that repeatedly start capture streams or request the list of shareable windows. A developer reported that replayd then seems to stop responding. ([developer.apple.com](https://developer.apple.com/forums/thread/772365), reported, not rechecked)

## What you can do

- If memory keeps growing and you use BetterTouchTool, turn off its Notch Bar. One user reports that replayd then stopped growing. **Risk:** You lose the Notch Bar. Quitting BetterTouchTool did not release memory already in use. ([community.folivora.ai](https://community.folivora.ai/t/btt-cause-replayd-memory-usage-to-continiously-grow/46936), reported)
- If replayd holds gigabytes of memory, force quit it in Activity Monitor. One user reports that it returns at a normal level. **Risk:** Expect a recording or screen share in progress to stop. Memory can grow again if the same app keeps capturing. ([github.com](https://github.com/lwouis/alt-tab-macos/issues/4194), reported)
- If capture streams stop in every app, end replayd for the user, then reopen the capturing apps. A developer found that reopening alone did not help. **Risk:** Expect active captures to end. Save or stop recordings first. ([developer.apple.com](https://developer.apple.com/forums/thread/772365), reported, not rechecked)
- If screen sharing drops in Tuple, free up disk space. Tuple asks for at least 32 GB free and says macOS ends its connection when replayd cannot write its cache. **Risk:** None from the check itself; take care which files you delete. ([docs.tuple.app](https://docs.tuple.app/troubleshooting/minimum-disk-space-requirements), reported)

## Is replayd a virus?

The genuine replayd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.replayd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/replayd`.

## Can I disable replayd?

- In-app capture, recording and broadcast through ReplayKit. (documented)
- Capture streams in ScreenCaptureKit apps. A developer reports that output stops without an error to the app when replayd seems to stop responding. ([developer.apple.com](https://developer.apple.com/forums/thread/772365), reported, not rechecked)
- Screen sharing in Tuple, which loses its connection if replayd ends it for lack of disk space. ([docs.tuple.app](https://docs.tuple.app/troubleshooting/minimum-disk-space-requirements), reported)

**Supported way to turn it off.** System Settings \> Privacy & Security \> Screen & System Audio Recording turns capture on or off per listed app, not replayd itself.

## What does replayd do?

Apple's man page calls it the macOS daemon that supports ReplayKit and says users should not launch it manually. It runs as a launchd agent for the logged-in user. Developer crash reports and logs show ScreenCaptureKit clients talking to it over XPC. The app that asked for the capture is a different process, so replayd activity alone does not show which app is capturing.

**Starts.** On demand.

**Connected with.** Screen recording and screenshots in third-party apps, In-app recording and broadcast with ReplayKit, Window thumbnails in apps such as AltTab, Screen sharing in apps such as Tuple, Screen & System Audio Recording permission.

**History.** First appeared in macOS 10.15, per the man page. A script author reports that since macOS 15.1 it updates an app's approval date at each screen capture request.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.15 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: camera, microphone, photos, sending keyboard and mouse events, screen recording.
- **Entitlements:** 66, among them private user data (5), protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.replayd`, `com.apple.replayd-cache-delete`, `com.apple.replaykit.sharingsession`, `com.apple.replaykit.sharingsession.notification`, `com.apple.usernotifications.delegate.com.apple.ReplayKitNotifications`.

<details><summary>All 66 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.check-by-audit-token`
- `com.apple.private.tcc.manager.get-identity-for-credential`

**Protected system storage**

- `com.apple.private.security.storage.AppDataContainers`

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `application-identifier`
- `com.apple.QuartzCore.get-client-port`
- `com.apple.backboardd.replayClone`
- `com.apple.backboardd.touchStreams`
- `com.apple.backboardd.virtualDisplay`
- `com.apple.coreaudio.app-tap`
- `com.apple.coreaudio.private.SystemWideTap`
- `com.apple.coremedia.virtualdisplay.allow`
- `com.apple.coremedia.virtualdisplaysession`
- `com.apple.frontboardservices.display-layout-monitor`
- `com.apple.itunesstored.private`
- `com.apple.mobile.deleted.AllowFreeSpace`
- `com.apple.photos.bourgeoisie`
- `com.apple.private.CacheDelete`
- `com.apple.private.ReplayKitAngel.client`
- `com.apple.private.SkyLight.contentstream`
- `com.apple.private.SkyLight.screencaptureproxying`
- `com.apple.private.audio.interprocess-tap`
- `com.apple.private.audio.suppress-mic-indicator`
- `com.apple.private.avfoundation.audio-format-override`
- `com.apple.private.biome.read-write`
- `com.apple.private.cmcapture.frame-receiver`
- `com.apple.private.controlcenter.service.moduleidentifiers`
- `com.apple.private.coreaudio.borrowaudiosession.allow`
- `com.apple.private.mediaexperience.allowrecordingduringcall`
- `com.apple.private.privacy.accounting.write`
- `com.apple.private.rtcreportingd`
- `com.apple.private.runningboard.assertions.replayd`
- `com.apple.private.screencapturekit.noprompt`
- `com.apple.private.screencapturekit.sharingsession`
- `com.apple.private.screencapturekit.sharingsessionsystemui`
- `com.apple.private.screencapturekit.suppress-screen-indicator`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.skylight.event-tap.direct-touch`
- `com.apple.private.skylight.expanse`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.runningboard.cameracapture`
- `com.apple.runningboard.endowment-originator`
- `com.apple.runningboard.listallassertions`
- `com.apple.runningboard.process-state`
- `com.apple.screen_watcher_notification`
- `com.apple.security.application-groups`
- `com.apple.security.device.audio-input`
- `com.apple.security.device.camera`
- `com.apple.security.device.microphone`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.files.user-selected.read-write`
- `com.apple.security.script-restrictions`
- `com.apple.selectivesharing.session_system`
- `com.apple.selectivesharing.system`
- `com.apple.springboard.CFUserNotification`
- `com.apple.springboard.statusbarstyleoverrides`
- `com.apple.springboard.statusbarstyleoverrides.coordinator`
- `com.apple.systemstatus.domains`
- `com.apple.systemstatus.publisher.domains`
- `com.apple.telephonyutilities.callservicesd`
- `seatbelt-profiles`

</details>

## Files

- `~/Library/Group Containers/group.com.apple.replayd/ScreenCaptureApprovals.plist`: Reported to store the approval dates behind macOS 15's repeated screen capture prompts. ([source](https://tinyapps.org/blog/202409180700_disable_sequoia_nag.html))

## Management profile keys

- `allowScreenShot (com.apple.applicationaccess)`: If false, disables saving screenshots and capturing screen recordings. Available since macOS 10.14.4. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `forceBypassScreenCaptureAlert (com.apple.applicationaccess)`: If true, the screen capture alert is not shown. Available since macOS 15.1, default false. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.replayd` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.replayd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [ScreenCaptureKit authorization fails after tccd exhausts file descriptors (FB24757092)](https://developer.apple.com/forums/thread/848165) (Apple Developer Forums, 2026-09): Logs of a case where replayd reports a denial but the fault is in tccd. An Apple engineer replies.
2. [BTT cause replayd memory usage to continiously grow](https://community.folivora.ai/t/btt-cause-replayd-memory-usage-to-continiously-grow/46936) (BetterTouchTool Community, 2026-05-05): One user traces the growth to a single feature, with replies from the app's developer.
3. [ScreenCaptureKit crash](https://developer.apple.com/forums/thread/772365) (Apple Developer Forums, 2025-01): Small test program, error log and results on macOS 13.6, 14.4 and 15.1.
4. [Meridian ticket 524](https://sourceforge.net/p/meridianos/tickets/524/) (SourceForge, 2026-07-21): For developers: 14 app crash reports that all fault on the XPC queue to replayd.
5. [High RAM usage from replayd system daemon when thumbnails are enabled](https://github.com/lwouis/alt-tab-macos/issues/4194) (GitHub, 2025-02-04): Many users' memory figures over 18 months, including one without AltTab installed. Closed with no confirmed cause.

## What is missing

How to tell normal work from a problem, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about replayd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=replayd%3A%20&process=replayd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22replayd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
