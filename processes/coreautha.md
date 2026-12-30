---
name: "coreautha"
summary: "Shows the interface for LocalAuthentication, the framework apps use to confirm your identity with Touch ID or a password."
summary_basis: documented
path: "/System/Library/Frameworks/LocalAuthentication.framework/Support/coreautha.bundle/Contents/MacOS/coreautha"
kind: daemon and agent
launchd_labels: ["com.apple.LocalAuthentication.UIAgent","com.apple.LocalAuthentication.UIAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# coreautha

Shows the interface for LocalAuthentication, the framework apps use to confirm your identity with Touch ID or a password.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, \_securityagent |
| Starts | On demand |
| Connected with | Touch ID prompts, Password prompts that apps show through LocalAuthentication |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about coreautha](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coreautha%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coreautha%3A%20&process=coreautha) |

## What it does

Apple's man page calls it the LocalAuthentication user interface agent and says not to run it directly. It has two launchd jobs with the same label: an agent that runs as the logged-in user, and a daemon that runs as \_securityagent. A 2024 log shows it closing an authentication dialog and telling loginwindow to release a Touch ID screen lock assertion. In telemetry it can appear under its signing identifier, com.apple.LocalAuthentication.UIAgent.

**History.** Its man page in macOS 27.3 is dated February 15, 2017.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.LocalAuthentication.UIAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/LocalAuthentication.framework/Support/coreautha.bundle/Contents/MacOS/coreautha`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Touch ID and password dialogs requested through LocalAuthentication would probably not appear, so those requests could not be approved on screen. (inferred)

## Why it gets busy

- It is handling an authentication request. A 2024 log shows it closing its dialog, releasing its Touch ID assertion, and cleaning up when the client is gone. ([reported](https://developer.apple.com/forums/content/attachment/1836b4fc-11be-4116-9b45-8162d957ad8f))

## What it can reach

- **Entitlements:** 12, among them credentials and keys (6), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.LocalAuthentication.Assertions`, `com.apple.LocalAuthentication.DFR`, `com.apple.LocalAuthentication.UI`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.device`, `com.apple.keystore.device.verify`, `com.apple.keystore.filevault`, `com.apple.private.applecredentialmanager.allow`, `com.apple.private.applekeystored.exists`, `com.apple.private.applekeystored.verify`

**Kernel and hardware:** `com.apple.security.temporary-exception.iokit-user-client-class`

**Other:** `com.apple.developer.applesignin`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.DFRPlacementTouchID`, `com.apple.private.DFRSystemModalPresentation`, `com.apple.private.sessionagent.spi`

</details>

## launchd jobs

- `com.apple.LocalAuthentication.UIAgent` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.LocalAuthentication.UIAgent.plist`
- `com.apple.LocalAuthentication.UIAgent` (daemon): `/System/Library/LaunchDaemons/com.apple.LocalAuthentication.UIAgent.login.plist`

## Security history

- [CVE-2026-114007](https://support.apple.com/en-us/150143), fixed in macOS 27.3: An app may be able to access sensitive user data. Apple names the component Local Authentication (Apple names the component, not this process), not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [System log attached to an Apple Developer Forums post](https://developer.apple.com/forums/content/attachment/1836b4fc-11be-4116-9b45-8162d957ad8f) (developer.apple.com, 2024-03-18): Raw log of coreautha closing its dialog, releasing Touch ID assertions and talking to loginwindow.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss coreautha

Seen it use too much CPU, or know what is missing here? [Open an issue about coreautha](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coreautha%3A%20&process=coreautha) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coreautha%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/coreautha.md)
