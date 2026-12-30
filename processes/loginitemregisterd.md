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

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/loginitemregisterd)

## Is loginitemregisterd a virus?

The genuine loginitemregisterd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.xpc.loginitemregisterd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/loginitemregisterd`.

## Can I disable loginitemregisterd?

- An app's login items may not get registered, so its helper may not open at login. (inferred)

## What does loginitemregisterd do?

Apple's man page calls it the Login Item Registration Daemon. launchd runs it as an agent for the logged-in user, and other processes reach it through the Mach service com.apple.xpc.loginitemregisterd. A developer reported that calls to SMLoginItemSetEnabled led to a crash in this process, which ties it to that older login item API. Apple tells developers to use SMAppService instead on macOS 13 and later.

**Starts.** On demand.

**Connected with.** Login items built into apps, Apps that open a helper at login.

**History.** The man page is dated 25 July 2014, as is a copy in the OS X 10.11 SDK.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.xpc.loginitemregisterd`.

## launchd jobs

- `com.apple.xpc.loginitemregisterd` (agent): `/System/Library/LaunchAgents/com.apple.xpc.loginitemregisterd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [loginitemregisterd crash](https://developer.apple.com/forums/thread/106334) (Apple Developer Forums): A developer's report of this process crashing on each call to SMLoginItemSetEnabled.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about loginitemregisterd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=loginitemregisterd%3A%20&process=loginitemregisterd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22loginitemregisterd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
