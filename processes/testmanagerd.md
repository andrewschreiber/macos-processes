---
name: "testmanagerd"
summary: "Probably the go-between for Xcode's XCTest runs, helping test runners control and record the Mac during user interface tests."
summary_basis: inferred
path: "/usr/libexec/testmanagerd"
kind: daemon and agent
launchd_labels: ["com.apple.testmanagerd","com.apple.testmanagerd.remote"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# testmanagerd

Probably the go-between for Xcode's XCTest runs, helping test runners control and record the Mac during user interface tests.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, root |
| Starts | On demand |
| Connected with | Xcode, XCTest and XCUITest, xcodebuild test, UI Automation password prompt, Continuous integration test Macs |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about testmanagerd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22testmanagerd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=testmanagerd%3A%20&process=testmanagerd) |

## What it does

launchd runs it as an agent for the logged-in user, which offers com.apple.testmanagerd.control, and as a root daemon with "remote" test service names. Its broad entitlements cover input event dispatch, screen capture without a prompt or indicator, simulated location, privacy permission changes, VoiceOver testing and diagnostic collection.

**History.** In macOS 27.3, the automationmodetool command that allows UI testing without authentication stopped accepting an administrator password from standard input and now always asks in the UI.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.testmanagerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/testmanagerd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- xcodebuild test fails before the tests run, saying the connection to com.apple.testmanagerd.control was invalidated. ([reported](https://speakerdeck.com/player/2972ef0567874e1a8fce8e58bf3c4f83))
- If it stops answering, the test runner can hang and time out while starting its control session. ([reported](https://github.com/OA-Creation/moments-photo-memory/pull/438))

## Why it gets busy

- Test runs on Apple silicon build Macs with 8 GB of memory. One developer on Ventura with Xcode 14.3 saw it use more than 9 GB, while matching Intel Macs were fine. ([reported](https://developer.apple.com/forums/thread/730007))
- Probably screen recording and log or diagnostic collection during UI tests. Its entitlements include video compression, ScreenCaptureKit, spindump and log streaming. (inferred)

## What you can do

- If xcodebuild test says com.apple.testmanagerd.control was invalidated, with error 3 (No such process), log in to the Mac or VM graphically, then rerun the tests. **Risk:** Anyone with access to the screen can use the open session. ([reported](https://speakerdeck.com/player/2972ef0567874e1a8fce8e58bf3c4f83))
- Build an unattended test VM with auto-login and always attach a virtual display; one project reports that xcodebuild test then works over SSH. **Risk:** The account opens without a password at startup; use only on an isolated test machine. ([reported](https://github.com/starredjaco/augur))
- To allow Automation Mode without authentication on a test Mac, run: automationmodetool enable-automationmode-without-authentication. On macOS 27.3, first log in to an administrator account through the UI, and run it at least once. **Risk:** UI tests can turn on Automation Mode without approval, even after restarts; use on dedicated test machines. ([documented](https://developer.apple.com/documentation/macos-release-notes/macos-27_3-release-notes))

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, screen recording.
- **Entitlements:** 27, among them private user data (2), credentials and keys (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.dt.xctestd.target`, `com.apple.testmanagerd`, `com.apple.testmanagerd.control`, `com.apple.dt.xctestd.remote.runner`, `com.apple.dt.xctestd.remote.target`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.delete`

**Credentials and keys:** `com.apple.private.LocalAuthentication.CallerName`

**Kernel and hardware:** `com.apple.private.hid.client.event-dispatch.internal`

**Other:** `com.apple.coremedia.compressionsession`, `com.apple.coremedia.decompressionsession`, `com.apple.dt.xctautomationsupport.LogArchiveCollector.client`, `com.apple.locationd.authorizeapplications`, `com.apple.locationd.clearauthorizations`, `com.apple.locationd.simulation`, `com.apple.multitasking.unlimitedassertions`, `com.apple.osanalytics.canusediagnosticmonitor`, `com.apple.private.accessibility.copyVoiceOverInfo`, `com.apple.private.accessibility.enableVoiceOverXCUITesting`, `com.apple.private.accessibility.sendVoiceOverCommand`, `com.apple.private.dt.automationmode.writer-client`, `com.apple.private.logging.stream`, `com.apple.private.screencapturekit.noprompt`, `com.apple.private.screencapturekit.suppress-screen-indicator`, `com.apple.private.security.daemon-container`, `com.apple.private.spindump.generatespindump`, `com.apple.runningboard.process-state`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.ts.play-media`, `com.apple.systemstatus.publisher.domains`, `com.apple.tailspin.dump-output`

</details>

## launchd jobs

- `com.apple.testmanagerd` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.testmanagerd.plist`
- `com.apple.testmanagerd.remote` (daemon): `/System/Library/LaunchDaemons/com.apple.testmanagerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [テストを司るデーモンに会いに行く 〜隔離した仮想マシンでテストを通すまで〜](https://speakerdeck.com/player/2972ef0567874e1a8fce8e58bf3c4f83) (Speaker Deck, 2026-09-12): Japanese slides tracing the invalidated connection error in a macOS VM to a missing graphical login session.
2. [testmanagerd constantly requests password to enable UI Automation on macOS Monterey](https://developer.apple.com/forums/thread/693850) (Apple Developer Forums): The repeated password prompt, the automationmodetool command, and a user who still got a timeout.
3. [Excessive memory use by testmanagerd on M1/M2 systems](https://developer.apple.com/forums/thread/730007) (Apple Developer Forums): Compares Intel and Apple silicon build Macs with the same software; no confirmed fix.
4. [Retry a Mac job that failed without a test verdict once on GitHub's Macs](https://github.com/OA-Creation/moments-photo-memory/pull/438) (GitHub): Timeouts on two test runners, where restarting testmanagerd did not help.
5. [automationmodetool(1)](https://keith.github.io/xcode-man-pages/automationmodetool.1.html) (Xcode man pages (mirror)): Manual for the tool that decides whether UI testing needs a password; does not name testmanagerd.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss testmanagerd

Seen it use too much CPU, or know what is missing here? [Open an issue about testmanagerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=testmanagerd%3A%20&process=testmanagerd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22testmanagerd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/testmanagerd.md)
