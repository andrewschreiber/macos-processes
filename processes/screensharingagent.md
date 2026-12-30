---
name: "ScreensharingAgent"
summary: "Gives remote viewers access to a logged-in user's session during Screen Sharing or Remote Management, together with the system daemon screensharingd."
summary_basis: documented
path: "/System/Library/CoreServices/RemoteManagement/ScreensharingAgent.bundle/Contents/MacOS/ScreensharingAgent"
kind: agent
launchd_labels: ["com.apple.screensharing.agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ScreensharingAgent

Gives remote viewers access to a logged-in user's session during Screen Sharing or Remote Management, together with the system daemon screensharingd.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Screen Sharing, Remote Management, Apple Remote Desktop, VNC viewers that connect to the Mac |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26) |
| Discuss | [GitHub issues about ScreensharingAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreensharingAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreensharingAgent%3A%20&process=ScreensharingAgent) |

## What it does

This launchd agent runs as the logged-in user, not as root, and Apple's man page says not to run it directly. Its entitlements also cover virtual displays, audio capture and the shared clipboard.

**History.** Since macOS 10.14, kickstart gives view-only Screen Sharing access. Since macOS 12.1, it can no longer enable Screen Sharing; Apple's guide points to the Sharing settings or device management.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.screensharing.agent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/RemoteManagement/ScreensharingAgent.bundle/Contents/MacOS/ScreensharingAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Remote access to the user's session through Screen Sharing or Remote Management, according to the man page. (documented)
- If it runs without the Screen Recording permission, viewers see only black. ([reported](https://github.com/sibson/vncdotool/pull/600))
- Without the PostEvent permission, remote clicks and keys do nothing. ([reported](https://github.com/madarco/agentbox/pull/674))

**Supported way to turn it off.** System Settings \> General \> Sharing: turn off Screen Sharing and Remote Management. Only one can be on at a time.

## Why it gets busy

- Probably an active remote session, because the process captures the screen and links Apple's video encoding frameworks. (inferred)
- A High Performance session, which Apple says needs 75 megabits per second for a single 4K display. Which process carries that traffic is not stated. ([documented](https://support.apple.com/guide/mac-help/screen-sharing-type-options-on-mac-mchl1883115d/mac))

**Normal or not?** Apple says a High Performance session blanks the remote Mac's connected displays when you sign in as its logged-in user.

## What you can do

- If viewers get "Screen Sharing is disabled" after setup with launchctl or kickstart, turn it on in System Settings. One developer reports that only this switch adds the agent's permissions. **Risk:** Opens the Mac to remote viewing and control; limit who has access. ([reported](https://github.com/vaclavik-xyz/noglass/pull/10))
- If remote users of managed Macs can see but not control, deploy a privacy profile allowing PostEvent for com.apple.screensharing.agent, then run kickstart. Admins reported this worked on macOS 10.14. **Risk:** Allows remote mouse and keyboard input without local approval. Reports are from 2018 and 2019, so test on current macOS. ([reported](https://community.jamf.com/general-discussions-2/enable-remote-management-full-control-in-mojave-13648/index3.html))
- Check the screensharingd log for the screenCapture and postEvents flags; 0 was reported when the agent lacked that permission. **Risk:** None, only reads the log. ([reported](https://github.com/vaclavik-xyz/noglass/pull/10))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 34, among them private user data (1), protected system storage (1), kernel and hardware (3), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.screensharing.agent`.
- **Network:** Screen Sharing uses TCP port 5900 by default; High Performance sessions also need UDP ports 5900, 5901 and 5902 between the Macs. The agent has network client and server entitlements, but Apple does not say which ports it handles.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.universalaccess`

**Kernel and hardware:** `com.apple.private.hid.client.admin`, `com.apple.private.hid.client.event-dispatch`, `com.apple.private.iokit.assertonlidclose`

**Network and iCloud:** `com.apple.private.ids.identityservicesd`, `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `com.apple.coreaudio.app-tap`, `com.apple.developer.hardened-process`, `com.apple.private.SkyLight.displaycontrol`, `com.apple.private.SkyLight.screencapturedirect`, `com.apple.private.SkyLight.virtualdisplay`, `com.apple.private.accessibility.copyVoiceOverInfo`, `com.apple.private.accessibility.sendVoiceOverCommand`, `com.apple.private.accessibility.visuals`, `com.apple.private.audio.interprocess-tap`, `com.apple.private.coreservices.useractivityd.sharedpasteboard`, `com.apple.private.logind.spi`, `com.apple.private.screencapturekit.noprompt`, `com.apple.private.screencapturekit.systemRecording`, `com.apple.private.screensharing.xpcaccepted`, `com.apple.private.sessionagent.spi`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.device.microphone`, `com.apple.security.distributed-notification`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.videoconference.allow-conferencing`

</details>

## Management profile keys

- `PostEvent (Privacy Preferences Policy Control payload, com.apple.TCC.configuration-profile-policy)`: Lets specified apps send input events to the system. ([source](https://support.apple.com/guide/deployment/privacy-preferences-policy-control-payload-dep38df53c2a/web))
- `ScreenCapture (Privacy Preferences Policy Control payload, com.apple.TCC.configuration-profile-policy)`: Can deny an app access to the screen contents. Apple describes it as a deny setting, so a profile cannot grant access. ([source](https://developer.apple.com/documentation/devicemanagement/privacypreferencespolicycontrol/services-data.dictionary))

## launchd jobs

- `com.apple.screensharing.agent` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.screensharing.agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Grant Screen Sharing screen capture and event posting on the macOS runner](https://github.com/sibson/vncdotool/pull/600) (GitHub, 2026-12-12): Tests each permission separately on macOS 26.7, showing which fix black captures and ignored input.
2. [fix(vz): grant Screen Sharing Screen Recording and input at the vz-macos bake](https://github.com/madarco/agentbox/pull/674) (GitHub, 2026-12-06): For VM image builders: black screen cause on macOS 27.2.1, with log flags before and after the fix.
3. [feat(doctor): flag Screen Sharing without agent TCC grants](https://github.com/vaclavik-xyz/noglass/pull/10) (GitHub, 2026-12-12): Explains the "Screen Sharing is disabled" message after login and the log line that reveals it.
4. [Enable remote management (full control) in Mojave??](https://community.jamf.com/general-discussions-2/enable-remote-management-full-control-in-mojave-13648/index3.html) (Jamf Nation, 2018-09-02): Admins confirm a privacy profile that restores remote control on macOS 10.14.

## Not known yet

- Its files on disk

## Discuss ScreensharingAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about ScreensharingAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreensharingAgent%3A%20&process=ScreensharingAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreensharingAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/screensharingagent.md)
