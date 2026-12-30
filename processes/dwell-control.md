---
name: "Dwell Control"
summary: "Probably runs Dwell, the accessibility feature that clicks, drags or scrolls when the pointer rests on an item."
summary_basis: inferred
path: "/System/Library/CoreServices/Dwell Control.app/Contents/MacOS/Dwell Control"
kind: agent
launchd_labels: ["com.apple.DwellControl"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Dwell Control

Probably runs Dwell, the accessibility feature that clicks, drags or scrolls when the pointer rests on an item.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/dwell-control)

## What you can do

- If the pointer clicks by itself when it rests on an item, choose Pause in the dwell actions. Dwell on any dwell action in the Accessibility Keyboard to resume. **Risk:** Until you resume, a person who depends on eye or head tracking cannot click by dwelling. ([support.apple.com](https://support.apple.com/guide/mac-help/mchl437b47b0/mac), documented)
- If you do not use Dwell, turn off its options in System Settings \> Accessibility \> Keyboard \> Accessibility Keyboard options \> Dwell. **Risk:** Dwell actions may become unavailable; first check that nobody who uses this Mac needs them. ([support.apple.com](https://support.apple.com/guide/mac-help/mchl437b47b0/mac), inferred)

## Is Dwell Control a virus?

The genuine Dwell Control is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.DwellControl"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Dwell Control.app/Contents/MacOS/Dwell Control`.

## Can I disable Dwell Control?

- Dwell clicking, dragging and scrolling would probably stop, which can leave a person who uses eye or head tracking without a way to click. (inferred)

**Supported way to turn it off.** System Settings \> Accessibility \> Keyboard \> Accessibility Keyboard options \> Dwell

## What does Dwell Control do?

Apple documents Dwell for eye- or head-tracking technology, used with the Accessibility Keyboard, but does not name this process; the link is inferred from its name, accessibility entitlements and AssistiveControlSupport framework. It is a launchd agent that runs as the logged-in user.

**Starts.** On demand.

**Connected with.** Dwell, Accessibility Keyboard, Dwell status menu in the menu bar, System Settings \> Accessibility \> Keyboard.

**History.** A September 2016 article described the Dwell Control feature, not this process, as a new section of the Accessibility preferences in macOS Sierra.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control.
- **Entitlements:** 8, among them private user data (1), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.DwellControl.running`, `com.apple.DwellControl.startup`.

<details><summary>All 8 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.universalaccess`

**Other**

- `com.apple.private.SkyLight.accessibility.ui`
- `com.apple.private.accessibility.accessProtectedContent`
- `com.apple.private.accessibility.constResponsiblePid`
- `com.apple.private.accessibility.forceBundleLoad`
- `com.apple.private.accessibility.remoteDeviceContent`
- `com.apple.private.accessibility.visuals`

</details>

## launchd jobs

- `com.apple.DwellControl` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.DwellControl.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Use Dwell on Mac](https://support.apple.com/guide/mac-help/mchl437b47b0/mac) (support.apple.com): Apple's guide to dwell actions, pausing, and the menu bar and panel options.
2. [Change Keyboard settings for accessibility on Mac](https://support.apple.com/guide/mac-help/mchlae61a6de/mac) (support.apple.com): Lists every Dwell option, including dwell time, movement tolerance and default action.
3. [How to use Dwell in macOS 26 Tahoe](https://mcmw.abilitynet.org.uk/how-to-use-dwell-in-macos-26-tahoe) (mcmw.abilitynet.org.uk, 2025-11-14): Step-by-step Dwell setup guide from an accessibility charity.

## What is missing

Why it gets busy, how to tell normal work from a problem, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about Dwell Control](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Dwell%20Control%3A%20&process=Dwell%20Control) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Dwell%20Control%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
