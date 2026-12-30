---
name: "AccessibilityVisualsAgent"
summary: "Manages accessibility visuals for the logged-in user, per its Apple man page, which does not say which visuals or settings."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/AccessibilitySupport.framework/Versions/A/Resources/AccessibilityVisualsAgent.app/Contents/MacOS/AccessibilityVisualsAgent"
kind: agent
launchd_labels: ["com.apple.AccessibilityVisualsAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AccessibilityVisualsAgent

Manages accessibility visuals for the logged-in user, per its Apple man page, which does not say which visuals or settings.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/accessibilityvisualsagent)

## Is AccessibilityVisualsAgent a virus?

The genuine AccessibilityVisualsAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.AccessibilityVisualsAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AccessibilitySupport.framework/Versions/A/Resources/AccessibilityVisualsAgent.app/Contents/MacOS/AccessibilityVisualsAgent`.

## What does AccessibilityVisualsAgent do?

This launchd agent, an app bundle in Apple's private AccessibilitySupport framework, offers one Mach service, com.apple.AccessibilityVisualsAgent, and is distinct from the similarly named AXVisualSupportAgent. It links AppKit and QuartzCore and holds a private SkyLight accessibility entitlement, so it probably draws on screen.

**Starts.** On demand.

**History.** Its man page is dated April 12, 2017, and a public list of launchd man pages generated on macOS 10.15 Catalina includes it.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events.
- **Entitlements:** 2, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.AccessibilityVisualsAgent`.

<details><summary>All 2 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.private.SkyLight.accessibility.ui`

</details>

## launchd jobs

- `com.apple.AccessibilityVisualsAgent` (agent): `/System/Library/LaunchAgents/com.apple.AccessibilityVisualsAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about AccessibilityVisualsAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AccessibilityVisualsAgent%3A%20&process=AccessibilityVisualsAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AccessibilityVisualsAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
