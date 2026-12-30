---
name: "MotionTrackingAgent"
summary: "Captures the user's motion through the camera, as part of Apple's accessibility software, and appears to serve head pointer."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/AccessibilitySharedSupport.framework/Versions/Current/Support/MotionTrackingAgent"
kind: agent
launchd_labels: ["com.apple.accessibility.MotionTrackingAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MotionTrackingAgent

Captures the user's motion through the camera, as part of Apple's accessibility software, and appears to serve head pointer.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/motiontrackingagent)

## Why it gets busy

- Head pointer is on, which probably requires continuous analysis of camera video. (inferred)

## What you can do

- If you do not use head pointer, turn it off in System Settings \> Accessibility \> Motor \> Pointer Control. **Risk:** You can no longer move the pointer with your head or face, so have another way ready. ([support.apple.com](https://support.apple.com/guide/mac-help/mchlb2d4782b), documented)
- If tracking continues after that, quit MotionTrackingAgent in Activity Monitor, which one Catalina user said stopped it. **Risk:** Single report from 2020; head pointer users could lose pointer control. ([applemust.com](https://www.applemust.com/how-to-use-the-head-pointer-tool-on-catalina-mac/), reported)
- If head pointer moves erratically, improve the lighting on your face and head. **Risk:** None known. ([support.apple.com](https://support.apple.com/guide/mac-help/mchlb2d4782b), documented)

## Is MotionTrackingAgent a virus?

The genuine MotionTrackingAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessibility.MotionTrackingAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AccessibilitySharedSupport.framework/Versions/Current/Support/MotionTrackingAgent`.

## Can I disable MotionTrackingAgent?

- Head pointer and its facial expression actions probably stop working; one user reported that expressions had no effect after a force quit. ([applemust.com](https://www.applemust.com/how-to-use-the-head-pointer-tool-on-catalina-mac/), reported)

**Supported way to turn it off.** System Settings \> Accessibility \> Pointer Control \> Head pointer

## What does MotionTrackingAgent do?

It runs as the logged-in user, offers the Mach service com.apple.accessibility.MotionTrackingAgent, and links AVFoundation (camera capture) and Vision (image analysis). The link to head pointer comes from a user report, not from Apple.

**Starts.** On demand.

**Connected with.** Head pointer, Facial expressions used as switches, Accessibility \> Pointer Control.

**History.** The man page is dated November 13, 2018. A user reported the process in September 2020, commenting on an article about macOS Catalina.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: camera, keyboard and mouse events, `kTCCServiceMotion`.
- **Entitlements:** 6, among them private user data (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.accessibility.MotionTrackingAgent`.

<details><summary>All 6 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Kernel and hardware**

- `com.apple.private.kernel.work-interval`

**Other**

- `com.apple.QuartzCore.displayable-context`
- `com.apple.accessibility.api`
- `com.apple.private.avfoundation.capture.nonstandard-client.allow`
- `com.apple.private.avfoundation.metadata-cameras.allow`

</details>

## launchd jobs

- `com.apple.accessibility.MotionTrackingAgent` (agent): `/System/Library/LaunchAgents/com.apple.accessibility.MotionTrackingAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [MotionTrackingAgent(8)](https://manp.gs/mac/8/MotionTrackingAgent) (manp.gs): Online copy of Apple's man page.

## What is missing

How to tell normal work from a problem, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about MotionTrackingAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MotionTrackingAgent%3A%20&process=MotionTrackingAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MotionTrackingAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
