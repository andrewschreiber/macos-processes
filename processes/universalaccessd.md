---
name: "universalaccessd"
summary: "Provides the system services behind macOS accessibility features, formerly called Universal Access by Apple, for each logged-in user."
summary_basis: documented
path: "/usr/sbin/universalaccessd"
kind: agent
launchd_labels: ["com.apple.universalaccessd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# universalaccessd

Provides the system services behind macOS accessibility features, formerly called Universal Access by Apple, for each logged-in user.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/universalaccessd)

## Why is universalaccessd using so much CPU?

- On macOS Sonoma, switching windows or apps set off CPU bursts of a few seconds, which the author saw get worse in 14.4. ([eclecticlight.co](https://eclecticlight.co/2024/03/19/is-there-a-problem-in-sonomas-universalaccessd/), reported)
- A user in a Monterey-period thread linked custom pointer size and color settings to memory growth. ([forums.macrumors.com](https://forums.macrumors.com/threads/universalaccessd-high-memory-usage.2319150), reported, not rechecked)
- Repeatedly zooming the screen in and out was reported to increase memory use. ([forums.macrumors.com](https://forums.macrumors.com/threads/universalaccessd-high-memory-usage.2319150), reported, not rechecked)

## What you can do

- If its memory keeps growing and you use a custom pointer, set the pointer size to normal and reset its colors in System Settings \> Accessibility \> Display, then log out and back in. **Risk:** Pointer may be harder to see; based on one user's Monterey-period report, so may not help on newer versions. ([forums.macrumors.com](https://forums.macrumors.com/threads/universalaccessd-high-memory-usage.2319150), reported, not rechecked)

## Is universalaccessd a virus?

The genuine universalaccessd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.universalaccessd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/universalaccessd`.

## Can I disable universalaccessd?

- Accessibility features that rely on it would probably stop working or become unreliable; no source found lists exactly which. (inferred)

## What does universalaccessd do?

launchd starts it as an agent at session load, even if no accessibility feature was turned on by hand, and Apple's man page says it has no configuration options and should not be run manually. Its entitlements refer to motion cues, name recognition, touch accommodations and accessibility visuals, which suggests it supports several features, and also let it read and change privacy (TCC) permissions, so that ability alone is not a sign of tampering.

**Starts.** At login.

**Connected with.** System Settings \> Accessibility, Pointer size and color, Zoom.

**History.** The man page is dated October 6, 2011, so the process dates back at least that far.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.5 MB |
| CPU time, idle desktop | 0.07 s in 30 minutes, 0.29 s in the first hour after startup |
| Wakeups, idle desktop | 342 in 30 minutes |
| Started by launchd | 2 times in the first hour |
| Memory, login screen | 6.8 to 6.9 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control.
- **Entitlements:** 22, among them private user data (3), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.universalaccessd.running`, `com.apple.universalaccessd.startup`.

<details><summary>All 22 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`

**Protected system storage**

- `com.apple.private.security.storage.universalaccess`

**Other**

- `com.apple.accessibility.axassets`
- `com.apple.accessibility.guest-pass.client`
- `com.apple.accessibility.image-explorer.client`
- `com.apple.accessibility.motioncues.client`
- `com.apple.accessibility.namerecognition.client`
- `com.apple.accessibility.statistics`
- `com.apple.accessibility.touchaccommodations.client`
- `com.apple.chrono.controls`
- `com.apple.chrono.descriptorEnablement`
- `com.apple.chronoservices`
- `com.apple.private.SkyLight.accessibility.ui`
- `com.apple.private.acccessibility.motionTrackingClient`
- `com.apple.private.accessibility.forceBundleLoad`
- `com.apple.private.accessibility.mayNeedBundleLoad`
- `com.apple.private.accessibility.secureTap`
- `com.apple.private.accessibility.visuals`
- `com.apple.private.skylight.accessibility.pse`
- `com.apple.security.exception.mach-lookup.global-name`

</details>

## Files

- `~/Library/Preferences/com.apple.universalaccess.plist`: The user's accessibility preferences. Use by this process is inferred from the matching name and its universalaccess storage entitlement.

## Management profile keys

- `com.apple.universalaccess: closeViewHotkeysEnabled`: Turns on the Zoom keyboard shortcuts, not the process itself. ([source](https://atlc-prod-rno.apple.com/story/250015089))
- `com.apple.universalaccess: mouseDriverCursorSize`: Sets the pointer size; does not configure the process itself. ([source](https://atlc-prod-rno.apple.com/story/250015089))
- `com.apple.universalaccess: stickyKey`: Turns on Sticky Keys; does not configure the process itself. ([source](https://atlc-prod-rno.apple.com/story/250015089))

## launchd jobs

- `com.apple.universalaccessd` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.universalaccessd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Is there a problem in Sonoma's universalaccessd?](https://eclecticlight.co/2024/03/19/is-there-a-problem-in-sonomas-universalaccessd/) (The Eclectic Light Company, 2024-03-19): Shows log messages accompanying the CPU bursts, plus reader reports from other Macs. No confirmed fix.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about universalaccessd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=universalaccessd%3A%20&process=universalaccessd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22universalaccessd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
