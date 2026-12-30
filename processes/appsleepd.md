---
name: "appsleepd"
summary: "Provides what Apple calls app sleep services, probably supporting App Nap, which slows down apps you are not using."
summary_basis: inferred
path: "/usr/sbin/appsleepd"
kind: agent
launchd_labels: ["com.apple.appsleep"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# appsleepd

Provides what Apple calls app sleep services, probably supporting App Nap, which slows down apps you are not using.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | App Nap (probable) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about appsleepd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appsleepd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appsleepd%3A%20&process=appsleepd) |

## What it does

launchd runs it as an agent for the logged-in user, offering the Mach service com.apple.appsleep. Apple's manual page says it has no configuration options and should not be run manually, and Apple's App Nap guide does not name it, so that link is an inference.

**History.** Its manual page is dated February 1, 2013.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.appsleepd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/appsleepd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.appsleep`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`

</details>

## launchd jobs

- `com.apple.appsleep` (agent): `/System/Library/LaunchAgents/com.apple.appsleepd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [mojave man page for appsleepd](https://www.unix.com/man_page/mojave/8/appsleepd/) (unix.com, 2013-02-01): Apple's short manual page, as shipped with macOS Mojave.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss appsleepd

Seen it use too much CPU, or know what is missing here? [Open an issue about appsleepd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appsleepd%3A%20&process=appsleepd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appsleepd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/appsleepd.md)
