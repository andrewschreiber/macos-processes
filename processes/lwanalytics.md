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

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/lwanalytics)

## Is LWAnalytics a virus?

The genuine LWAnalytics is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.LWAnalytics"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/loginwindow.app/Contents/Resources/LWAnalytics`.

## What does LWAnalytics do?

launchd starts this helper inside loginwindow.app as an agent for the logged-in user, under the job com.apple.loginwindow.LWWeeklyMessageTracer. It links CoreAnalytics and frameworks for disks, user directories and the keybag, but no source found says which data it gathers.

**Starts.** On a schedule.

**Connected with.** Login window.

**History.** The launchd job already appears in a list of services generated on macOS 10.15. An Apple Community thread shows an older program in the same folder, also named LWWeeklyMessageTracer.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.logind.spi`

</details>

## launchd jobs

- `com.apple.loginwindow.LWWeeklyMessageTracer` (agent): `/System/Library/LaunchAgents/com.apple.loginwindow.LWWeeklyMessageTracer.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about LWAnalytics](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=LWAnalytics%3A%20&process=LWAnalytics) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22LWAnalytics%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
