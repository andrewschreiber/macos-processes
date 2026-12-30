---
name: "AutomationModeUI"
summary: "Shows an on-screen watermark while UI automation is enabled and lets the user turn automation off."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/AutomationMode.framework/AutomationModeUI.app/Contents/MacOS/AutomationModeUI"
kind: agent
launchd_labels: ["com.apple.dt.AutomationModeUI"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AutomationModeUI

Shows an on-screen watermark while UI automation is enabled and lets the user turn automation off.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/automationmodeui)

## Normal or not?

launchd keeps it alive, so the process alone does not mean that automation is on; the watermark does. If the watermark appears and nobody is running UI tests or an automation tool, find out what enabled it.

## What you can do

- If the Automation Running overlay stays after a test script, press Control + Option + Command + period. **Risk:** Stops UI automation, so a running test will probably fail. ([agileway.substack.com](https://agileway.substack.com/p/mac-desktop-app-test-automation-with-375), reported)
- Run automationmodetool with no arguments to see whether Automation Mode is enabled and needs authentication. **Risk:** None known; only prints the status. ([keith.github.io](https://keith.github.io/xcode-man-pages/automationmodetool.1.html), documented)
- If UI tests on a dedicated test Mac time out while enabling automation mode, run: sudo automationmodetool enable-automationmode-without-authentication **Risk:** Weakens a protection: UI automation can then be enabled without a password. One user still got the timeout. ([developer.apple.com](https://developer.apple.com/forums/thread/693850), reported)
- To require authentication again, run: sudo automationmodetool disable-automationmode-without-authentication **Risk:** Unattended UI tests can again stop at a password prompt. ([developer.apple.com](https://developer.apple.com/forums/thread/693850), reported)

## Is AutomationModeUI a virus?

The genuine AutomationModeUI is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.dt.AutomationModeUI"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AutomationMode.framework/AutomationModeUI.app/Contents/MacOS/AutomationModeUI`.

## Can I disable AutomationModeUI?

- Probably the UI automation watermark and the on-screen way to turn automation off. (inferred)

## What does AutomationModeUI do?

This launchd agent runs as the logged-in user and serves the mode used by UI tests, for example from Xcode or Appium. A 2021 guide quotes Apple as calling the overlay a security mechanism, so that automation cannot occur without the user's knowledge, and saw it on the physical screen even when tests ran under a different user.

**Starts.** Restarted under conditions.

**Connected with.** Xcode UI tests, Automation Running overlay, Appium tests of Mac apps, automationmodetool.

**History.** Its man page is dated January 6, 2021; an August 2021 guide describes the Automation Running overlay on a macOS 12 Monterey beta.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 6, among them kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All 6 entitlements</summary>

**Kernel and hardware**

- `com.apple.private.hid.client.event-monitor`

**Other**

- `com.apple.private.SkyLight.event.monitor`
- `com.apple.private.dt.automationmode.writer-client`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.temporary-exception.sbpl`

</details>

## launchd jobs

- `com.apple.dt.AutomationModeUI` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.dt.AutomationModeUI.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [testmanagerd constantly requests password to enable UI Automation on macOS Monterey](https://developer.apple.com/forums/thread/693850) (Apple Developer Forums, 2021-11): Covers the password prompt and timeout, with a fix relayed from an Apple support engineer.
2. [How to Setup Xcode 13 Server for macOS Development](https://indiespark.org/software/setup-xcode-13-server-macos-development/) (indiespark.org, 2021-08-19): Shows the overlay on a test server and quotes Apple on why it exists.
3. [automationmodetool man page](https://keith.github.io/xcode-man-pages/automationmodetool.1.html) (keith.github.io, 2021-03-18): Copy of Apple's man page for automationmodetool.

## What is missing

Why it gets busy, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about AutomationModeUI](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AutomationModeUI%3A%20&process=AutomationModeUI) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AutomationModeUI%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
