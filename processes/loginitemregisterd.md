---
name: "loginitemregisterd"
summary: "Registers login items contained inside an app with LaunchServices, the macOS database of apps."
summary_basis: documented
path: "/usr/libexec/loginitemregisterd"
kind: agent
launchd_labels: ["com.apple.xpc.loginitemregisterd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# loginitemregisterd

Registers login items contained inside an app with LaunchServices, the macOS database of apps.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Login items built into apps, Apps that open a helper at login |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about loginitemregisterd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22loginitemregisterd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=loginitemregisterd%3A%20&process=loginitemregisterd) |

## What it does

Apple's man page calls it the Login Item Registration Daemon. launchd runs it as an agent for the logged-in user, and other processes reach it through the Mach service com.apple.xpc.loginitemregisterd. A developer reported that calls to SMLoginItemSetEnabled led to a crash in this process, which ties it to that older login item API. Apple tells developers to use SMAppService instead on macOS 13 and later.

**History.** The man page is dated 25 July 2014, as is a copy in the OS X 10.11 SDK.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.xpc.loginitemregisterd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/loginitemregisterd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- An app's login items may not get registered, so its helper may not open at login. (inferred)

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.xpc.loginitemregisterd`.

## launchd jobs

- `com.apple.xpc.loginitemregisterd` (agent): `/System/Library/LaunchAgents/com.apple.xpc.loginitemregisterd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [loginitemregisterd crash](https://developer.apple.com/forums/thread/106334) (Apple Developer Forums): A developer's report of this process crashing on each call to SMLoginItemSetEnabled.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss loginitemregisterd

Seen it use too much CPU, or know what is missing here? [Open an issue about loginitemregisterd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=loginitemregisterd%3A%20&process=loginitemregisterd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22loginitemregisterd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/loginitemregisterd.md)
