---
name: "LoginUserService"
summary: "Probably looks up Open Directory account information for Apple's private login framework; Apple does not describe it publicly."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/login.framework/Versions/A/XPCServices/LoginUserService.xpc/Contents/MacOS/LoginUserService"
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

# LoginUserService

Probably looks up Open Directory account information for Apple's private login framework; Apple does not describe it publicly.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about LoginUserService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22LoginUserService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=LoginUserService%3A%20&process=LoginUserService) |

## What it does

This sandboxed XPC service in login.framework links the OpenDirectory framework and holds a private entitlement for opendirectoryd, which points to work with account records, but no source found confirms the exact task. It has no launchd job of its own, which fits an XPC service that starts when a client asks for it.

**History.** It dates back to at least macOS Mojave: an Apple Community thread title reports it crashing at every restart on 10.14.6. Its first appearance is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.LoginUserService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/login.framework/Versions/A/XPCServices/LoginUserService.xpc/Contents/MacOS/LoginUserService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.opendirectoryd.identity`, `com.apple.security.app-sandbox`

</details>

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

## Discuss LoginUserService

Seen it use too much CPU, or know what is missing here? [Open an issue about LoginUserService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=LoginUserService%3A%20&process=LoginUserService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22LoginUserService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/loginuserservice.md)
