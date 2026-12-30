---
name: "ManagementTestSubscriber"
summary: "Probably handles Apple's declarative device management test, which lets a management server check that management on a Mac works."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ManagementTestSubscriber.xpc/Contents/MacOS/ManagementTestSubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ManagementTestSubscriber

Probably handles Apple's declarative device management test, which lets a management server check that management on a Mac works.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_rmd, logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Device management (MDM), Declarative device management |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about ManagementTestSubscriber](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ManagementTestSubscriber%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ManagementTestSubscriber%3A%20&process=ManagementTestSubscriber) |

## What it does

This XPC service in the private RemoteManagement framework loads as a configuration subscriber and fetches configurations of type com.apple.configuration.management.test, according to macOS Sequoia logs. The test's text is echoed back in a status response, and the server can choose which status is returned.

**History.** Apple lists the test configuration as available from macOS 13.0; the process appears in a GitHub Actions Mac process list published in October 2023.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.ManagementTestSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ManagementTestSubscriber.xpc/Contents/MacOS/ManagementTestSubscriber`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.5 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Test configurations from a management server would probably go unprocessed or unanswered. (inferred)

## Why it gets busy

**Normal or not?** In a published macOS Sequoia log, it fetches and processes its configurations and logs "Fetching complete." within milliseconds. Two copies can run at once: one process list shows one under \_rmd and one under the logged-in user.

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.application-identifier`, `com.apple.private.remotemanagement.subscriber`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Reading DDM logging on macOS Sequoia](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/) (Der Flounder, 2025-08-19): Log entries of this and the other management subscribers, and how to read them.
2. [ManagementTest](https://developer.apple.com/documentation/devicemanagement/managementtest) (Apple Developer): Apple's page on the test configuration, with allowed enrollment types and an example.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss ManagementTestSubscriber

Seen it use too much CPU, or know what is missing here? [Open an issue about ManagementTestSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ManagementTestSubscriber%3A%20&process=ManagementTestSubscriber) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ManagementTestSubscriber%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/managementtestsubscriber.md)
