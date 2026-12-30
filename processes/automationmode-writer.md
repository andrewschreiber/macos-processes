---
name: "automationmode-writer"
summary: "Turns macOS UI automation mode on or off for authorized, entitled clients."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/AutomationMode.framework/automationmode-writer"
kind: daemon
launchd_labels: ["com.apple.dt.automationmode-writer"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# automationmode-writer

Turns macOS UI automation mode on or off for authorized, entitled clients.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Xcode UI tests (XCTest, XCUITest), Automation Mode, automationmodetool |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about automationmode-writer](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22automationmode-writer%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=automationmode-writer%3A%20&process=automationmode-writer) |

## What it does

This launchd daemon runs as root and offers two Mach services, one named reader and one named writer. It links the LocalAuthentication framework and probably takes part in the authentication check before Automation Mode starts.

**History.** The man page is dated January 6, 2021. A developer reported the password prompt on macOS 12 Monterey but not on macOS 11 Big Sur.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.automationmode-writer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AutomationMode.framework/automationmode-writer`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- UI tests that need Automation Mode would probably fail to start. (inferred)

## Why it gets busy

- Probably runs when a UI test tool asks to enable Automation Mode. (inferred)

## What you can do

- Run automationmodetool with no arguments to see whether Automation Mode is enabled and whether enabling it requires user authentication. **Risk:** None known; it only reports status. ([documented](https://keith.github.io/xcode-man-pages/automationmodetool.1.html))
- If a dedicated test or CI Mac keeps asking for a password before UI tests, run: sudo automationmodetool enable-automationmode-without-authentication **Risk:** Lets UI automation start without user approval. Needs an administrator. Keep it off personal Macs. ([documented](https://keith.github.io/xcode-man-pages/automationmodetool.1.html))
- To require authentication again, run: sudo automationmodetool disable-automationmode-without-authentication **Risk:** The password prompt returns and can stall or time out unattended UI tests. ([documented](https://keith.github.io/xcode-man-pages/automationmodetool.1.html))
- If tests on a connected iPhone or iPad still time out while enabling automation mode, look for a passcode prompt on the device. For one user, the Mac command did not stop it. **Risk:** Removing the device passcode avoids the prompt but lowers device security. ([reported](https://developer.apple.com/forums/thread/707040), not rechecked)

## What it can reach

- **Entitlements:** 1, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.dt.automationmode.reader`, `com.apple.dt.automationmode.writer`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.automation-mode`

</details>

## launchd jobs

- `com.apple.dt.automationmode-writer` (daemon): `/System/Library/LaunchDaemons/com.apple.dt.automationmode-writer.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Xcode UI tests and what automationmodetool does and does not cover](https://jaemyeong.com/en/blog/xcode-ui-automation-automationmodetool/) (jaemyeong.com, 2026-10-04): Separates Automation Mode authentication from privacy permissions. Status output checked on macOS 27.0.1.
2. [WebDriverAgent constantly requests password to enable UI Automation on macOS Monterey](https://developer.apple.com/forums/thread/707040) (Apple Developer Forums, 2022-06): An Apple engineer explains why the connected-device prompt exists and cannot be automated.
3. [automationmodetool(1) man page](https://keith.github.io/xcode-man-pages/automationmodetool.1.html) (keith.github.io, 2021-03-18): Mirror of Apple's manual for automationmodetool.
4. [XCTest UI Tests Trigger Password Prompt on macOS Sequoia – How to Disable in CI?](https://developer.apple.com/forums/thread/793307) (Apple Developer Forums, 2025-07): Shows the same prompt and fix on macOS Sequoia with Jenkins.
5. [testmanagerd constantly requests password to enable UI Automation on macOS Monterey](https://developer.apple.com/forums/thread/693850) (Apple Developer Forums, 2021-11): Describes the repeated prompt on a CI Mac and the command that stopped it for the poster.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss automationmode-writer

Seen it use too much CPU, or know what is missing here? [Open an issue about automationmode-writer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=automationmode-writer%3A%20&process=automationmode-writer) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22automationmode-writer%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/automationmode-writer.md)
