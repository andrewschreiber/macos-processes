---
name: "LWAnalytics"
summary: "Probably reports usage or configuration statistics about the login window through Apple's analytics system. Apple does not document it."
summary_basis: inferred
path: "/System/Library/CoreServices/loginwindow.app/Contents/Resources/LWAnalytics"
kind: agent
launchd_labels: ["com.apple.loginwindow.LWWeeklyMessageTracer"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# LWAnalytics

Probably reports usage or configuration statistics about the login window through Apple's analytics system. Apple does not document it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On a schedule |
| Connected with | Login window |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about LWAnalytics](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22LWAnalytics%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=LWAnalytics%3A%20&process=LWAnalytics) |

## What it does

launchd starts this helper inside loginwindow.app as an agent for the logged-in user, under the job com.apple.loginwindow.LWWeeklyMessageTracer. It links CoreAnalytics and frameworks for disks, user directories and the keybag, but no source found says which data it gathers.

**History.** The launchd job already appears in a list of services generated on macOS 10.15. An Apple Community thread shows an older program in the same folder, also named LWWeeklyMessageTracer.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.LWAnalytics"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/loginwindow.app/Contents/Resources/LWAnalytics`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.logind.spi`

</details>

## launchd jobs

- `com.apple.loginwindow.LWWeeklyMessageTracer` (agent): `/System/Library/LaunchAgents/com.apple.loginwindow.LWWeeklyMessageTracer.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss LWAnalytics

Seen it use too much CPU, or know what is missing here? [Open an issue about LWAnalytics](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=LWAnalytics%3A%20&process=LWAnalytics) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22LWAnalytics%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/lwanalytics.md)
