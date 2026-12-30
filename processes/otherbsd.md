---
name: "otherbsd"
summary: "Hands launchd the jobs it cannot find directly, including login items and launch agents in a user's home folder."
summary_basis: documented
path: "/usr/libexec/otherbsd"
kind: agent
launchd_labels: ["com.apple.xpc.otherbsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# otherbsd

Hands launchd the jobs it cannot find directly, including login items and launch agents in a user's home folder.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Login items, Launch agents in the user's home folder (~/Library/LaunchAgents), System Settings \> General \> Login Items |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about otherbsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22otherbsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=otherbsd%3A%20&process=otherbsd) |

## What it does

Apple's man page calls it the "Other Bootstrapper Daemon" and says launchd does not look up these jobs itself "for layering reasons". On macOS 27.3 it is a launchd agent that runs as the logged-in user, links the BackgroundTaskManagement framework, and has an entitlement named for bootstrapping login items.

**History.** The man page is dated 25 July, 2014.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.xpc.otherbsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/otherbsd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Login items would probably not start, because the man page makes this process responsible for bootstrapping them. (inferred)
- Launch agents in the user's home folder would probably not load, for the same reason. (inferred)

## What you can do

- If a login item or user launch agent does not start, running "sfltool dumpbtm" in Terminal, which prints the current status of login and background items, may help show why. **Risk:** Only prints information, but review the output before sharing: it may list installed background software. ([inferred](https://support.apple.com/guide/deployment/manage-login-items-background-tasks-mac-depdca572563/web))

## What it can reach

- **Entitlements:** 4, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.xpc.bootstrap`

**Other:** `com.apple.private.coreservices.canmanagebackgroundtasks`, `com.apple.private.xpc.aux-bootstrap`, `com.apple.private.xpc.launchd.loginitem-bootstrapper`

</details>

## launchd jobs

- `com.apple.xpc.otherbsd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.xpc.otherbsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss otherbsd

Seen it use too much CPU, or know what is missing here? [Open an issue about otherbsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=otherbsd%3A%20&process=otherbsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22otherbsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/otherbsd.md)
