---
name: "fskit_agent"
summary: "Per-user helper for FSKit, Apple's system for file systems as app extensions. It reports available and enabled modules to fskitd and launches them."
summary_basis: documented
path: "/usr/libexec/fskit_agent"
kind: agent
launchd_labels: ["com.apple.fskit.fskit_agent"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# fskit\_agent

Per-user helper for FSKit, Apple's system for file systems as app extensions. It reports available and enabled modules to fskitd and launches them.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | File System Extensions in System Settings, Third-party file system apps that use FSKit, macFUSE volumes mounted with the FSKit backend |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26) |
| Discuss | [GitHub issues about fskit\_agent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fskit_agent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fskit_agent%3A%20&process=fskit_agent) |

## What it does

It is a launchd agent that runs as the logged-in user, next to the fskitd daemon. App extensions and their enabled state belong to one user, so each user's choices are reported separately. The man page calls it the support agent for third-party extensions. The file system code itself is in the modules, not in this agent.

**History.** The man page is dated March 7, 2024. Apple lists public FSKit as available from macOS 15.4. An Apple engineer said macOS 26.5 improved how fskitd stays in sync with the LaunchServices database.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.fskit_agent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/fskit_agent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- fskitd could not get this user's module list or launch modules through the agent. Volumes that need a third-party FSKit module would probably not mount. (inferred)

**Supported way to turn it off.** System Settings \> General \> Login Items & Extensions \> File System Extensions turns individual modules on or off for the current user, not the agent.

## Why it gets busy

- fskitd asks it to list or launch modules, for example when a volume is mounted. (inferred)

## What you can do

- If a file system extension switch stays off and ignores clicks, open Login Items & Extensions in System Settings, switch to By Category, and turn it on under File System Extensions. **Risk:** The third-party module can handle volumes for your account. Enable only modules you trust. ([reported](https://github.com/macfuse/macfuse/issues/1194))
- If a third-party volume stops mounting after an app update, check that its module is still on under File System Extensions. One developer saw the agent drop a module during an update. **Risk:** Checking changes nothing. Turning the module on lets it handle your volumes again. ([reported](https://github.com/rmantilla13/onyxfs/pull/97))
- If a module works for only one user, log in as the other user and enable it there too. **Risk:** The module becomes active for that account too. ([reported](https://developer.apple.com/forums/thread/808594))

## What it can reach

- **Entitlements:** 9. They show what it may do, not what it does.
- **Mach services:** `com.apple.fskit.fskit_agent`.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.private.LiveFS.connection`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.extensionkit.extension-management`, `com.apple.private.fskit.module-runner`, `com.apple.private.security.restricted-application-group`, `com.apple.runningboard.terminateprocess`, `com.apple.security.application-groups`

</details>

## Files

- `/System/Library/LaunchAgents/com.apple.fskit.fskit_agent.plist`: The launchd job, per the man page.
- `~/Library/Group Containers/group.com.apple.fskit.settings/enabledModules.plist`: Updated when this user enables a module, according to a developer on Apple's forums. An Apple engineer calls such files implementation details. ([source](https://developer.apple.com/forums/thread/808594))

## launchd jobs

- `com.apple.fskit.fskit_agent` (agent), session: Background, Aqua: `/System/Library/LaunchAgents/com.apple.fskit.fskit_agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [FSKit: File System Extensions toggles remain off and ignore clicks on macOS 26.6.2](https://github.com/macfuse/macfuse/issues/1194) (GitHub (macFUSE), 2026-08-30): Maintainer shows with logs why the switch fails in one view but works in By Category.
2. [Onyx for Mac: drives stay disks across updates, and the fallback is never silent](https://github.com/rmantilla13/onyxfs/pull/97) (GitHub (onyxfs), 2026-09-30): Developer notes, from his own logs, on how an app update can make the agent forget an enabled module.
3. [fskit\_agent / enabledModules.plist In-Memory Cache Desync & Dirty ext4 Superblock Handling](https://github.com/HuanchuanTech/xlinuxfs/issues/1) (GitHub (xlinuxfs), 2026-08-25): One user's theory about stale enablement state. The maintainer recommends the normal enablement flow over the script.
4. [AppEx lifecycle improvements](https://developer.apple.com/forums/thread/831396) (Apple Developer Forums, 2026-06): Apple staff on stale extension registrations, per-user state and mounting as root.
5. [How can I get the system to use my FSModule for probing?](https://developer.apple.com/forums/thread/786270) (Apple Developer Forums): Apple engineer compares module counts in fskit\_agent and fskitd logs, then corrects himself and points to the developer's extension.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to

## Discuss fskit\_agent

Seen it use too much CPU, or know what is missing here? [Open an issue about fskit\_agent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fskit_agent%3A%20&process=fskit_agent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fskit_agent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/fskit_agent.md)
