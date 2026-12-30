---
name: "com.apple.AmbientDisplayAgent"
summary: "Probably adapts the display picture to the light in the room; Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AmbientDisplay.framework/Versions/A/XPCServices/com.apple.AmbientDisplayAgent.xpc/Contents/MacOS/com.apple.AmbientDisplayAgent"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.AmbientDisplayAgent

Probably adapts the display picture to the light in the room; Apple does not document it.

| | |
|---|---|
| Kind | XPC service |
| Runs as | root |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Automatically adjust brightness, Ambient light compensation |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.AmbientDisplayAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.AmbientDisplayAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.AmbientDisplayAgent%3A%20&process=com.apple.AmbientDisplayAgent) |

## What it does

This sandboxed XPC service in Apple's private AmbientDisplay framework is started by other system code, not its own launchd job, links CoreBrightness and DisplayServices, and has a private entitlement to monitor hardware input events. User reports tie it to the ambient light sensor and ambient light compensation, which a 2017 post describes as part of Automatically adjust brightness; a link to True Tone is plausible but unconfirmed by any source found.

**History.** It was already present in macOS Sierra Public Beta 1 in July 2016; the sources found do not say when it first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AmbientDisplayAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AmbientDisplay.framework/Versions/A/XPCServices/com.apple.AmbientDisplayAgent.xpc/Contents/MacOS/com.apple.AmbientDisplayAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 2.4 to 2.5 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Use of the ambient light sensor, according to a user who stopped the agent on macOS Sierra Public Beta 1. ([reported](https://sozercan.github.io/2016/07/09/high-cpu-usage-for-com-apple-ambientdisplayagent-on-macos-sierra-pb1/))
- Probably ambient light compensation; a 2017 post cites renaming the agent as a workaround for it. ([reported](https://infinitediaries.net/ambient-light-compensation-still-not-a-separate-function-still-a-problem/))

**Supported way to turn it off.** System Settings \> Displays \> Automatically adjust brightness (Ambient light compensation on some displays). No source confirms that turning it off stops the process.

## Why it gets busy

- High CPU use on macOS Sierra Public Beta 1, with "Read hardware overrides for display" errors in Console and no cause given. ([reported](https://sozercan.github.io/2016/07/09/high-cpu-usage-for-com-apple-ambientdisplayagent-on-macos-sierra-pb1/))
- An automatic light/dark mode switch by the Dynamic Dark Mode app on a Mac with an external monitor, in a 2019 report. ([reported](https://github.com/ApolloZhu/Dynamic-Dark-Mode/issues/61))

## What you can do

- Turn off Automatically adjust brightness in the Displays settings. A user in an old Apple Community thread about this agent's Console errors reported that this helped. **Risk:** You set the brightness yourself. The option may not be shown for an external display. ([reported](https://web.archive.org/web/20261116234121/https://discussions.apple.com/thread/7408209), not rechecked)
- If an external monitor goes dark when MonitorControl changes its brightness, force quit the agent in Activity Monitor, which helped one user on macOS 13.0.1. **Risk:** Temporary: the problem came back days later for that user, and the cause was never confirmed. ([reported](https://github.com/MonitorControl/MonitorControl/issues/1233))

## What it can reach

- **Entitlements:** 5, among them kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.private.hid.client.event-monitor`

**Other:** `com.apple.private.AmbientDisplay.messaging`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [External monitor connected to closed M1 MacBook Air (Ventura) goes dark on brightness adjustment. Appears to be conflict with AmbientDisplayAgent.](https://github.com/MonitorControl/MonitorControl/issues/1233) (GitHub (MonitorControl), 2022-11-20): Detailed report with a Console error and stack trace, closed without a confirmed cause.
2. [when auto switch triggered, the AmbientDisplayAgent process use cpu a lot.](https://github.com/ApolloZhu/Dynamic-Dark-Mode/issues/61) (GitHub (Dynamic Dark Mode), 2019-04-29): The app's developer calls the CPU problem a known macOS bug and refers the user to Apple.
3. [Ambient Light Compensation in macOS — Still a Problem](https://infinitediaries.net/ambient-light-compensation-still-not-a-separate-function-still-a-problem/) (Infinite Diaries, 2017-06-02): Describes the visible effect and cites a workaround that needs SIP turned off, which its source does not recommend.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss com.apple.AmbientDisplayAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.AmbientDisplayAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.AmbientDisplayAgent%3A%20&process=com.apple.AmbientDisplayAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.AmbientDisplayAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.ambientdisplayagent.md)
