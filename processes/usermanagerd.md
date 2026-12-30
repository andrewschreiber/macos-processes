---
name: "usermanagerd"
summary: "Manages user personas, the identity records macOS keeps for each user account, which the login window needs during login."
summary_basis: reported
path: "/usr/libexec/usermanagerd"
kind: daemon
launchd_labels: ["com.apple.mobile.usermanagerd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# usermanagerd

Manages user personas, the identity records macOS keeps for each user account, which the login window needs during login.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| Connected with | User accounts, Login window |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about usermanagerd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usermanagerd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usermanagerd%3A%20&process=usermanagerd) |

## What it does

It is a root daemon that launchd starts at load. An engineer who traced a login failure reports that each user's record holds four personas: Default, System, Universal and Personal. He also found that personas can be removed only through this daemon, by callers with a specific entitlement. Its own entitlements cover creating and managing personas, APFS and disk access, and enterprise volumes, so it probably also helps keep managed work data separate.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.usermanagerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/usermanagerd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.13 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 1.5 to 1.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Graphical logins hang while the login window waits for a persona reply that never comes. ([reported](https://github.com/taskcluster/community-tc-config/issues/1042))
- The user can appear as the console user while no desktop session or Dock ever starts. ([reported](https://github.com/mozilla-platform-ops/relops-bootstrap/pull/96))

## Why it gets busy

- On a Mac that creates and deletes many users, such as a build machine, an oversized persona file pushes the daemon past its 15 MB memory limit. It is killed and restarts about every 10 seconds. ([reported](https://github.com/taskcluster/community-tc-config/issues/1042))

**Normal or not?** In one report, persona.kb was 1 to 20 KB on healthy build Macs. About 1 MB or more, or kernel log lines saying usermanagerd exceeded its memory limit, signaled trouble.

## What you can do

- If logins hang, run: launchctl print system/com.apple.mobile.usermanagerd. A high run count with last exit reason JETSAM\_REASON\_MEMORY\_PERPROCESSLIMIT matches the reported crash loop. Then check the size of persona.kb. **Risk:** None, read-only. ([reported](https://github.com/taskcluster/community-tc-config/issues/1042))
- On build Macs with an oversized persona.kb, Mozilla engineers moved it to a root-only folder and rebooted. macOS rebuilt it at about 1 KB and logins worked again. **Risk:** Not an Apple procedure. Reported on three macOS 15 hosts, all with FileVault off; effect with FileVault on or managed accounts unknown. Keep the original file. ([reported](https://github.com/mozilla-platform-ops/relops-bootstrap/pull/96))
- Remove only persona.kb records whose GeneratedUID no longer belongs to a local user. On one stuck Mac, the waiting login finished within seconds. **Risk:** Hand-edits a system file. Persona IDs and unique strings can repeat between users, so matching on them can remove the wrong record. Back up first. ([reported](https://github.com/taskcluster/community-tc-config/issues/1042))

## What it can reach

- **Entitlements:** 21, among them credentials and keys (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.mobile.keybagd.UserManager.xpc`, `com.apple.mobile.usermanagerd.xpc`, `com.apple.system.libinfo.muser`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.private.applecredentialmanager.allow`, `com.apple.private.migrate-musr-system-keychain`, `com.apple.private.syncbubble-keychain`

**Other:** `com.apple.mkb.usersession.ops`, `com.apple.private.CacheDelete`, `com.apple.private.WebClips.read-write`, `com.apple.private.apfs.lock`, `com.apple.private.diskarbitrationd.enterprise`, `com.apple.private.persona-mgmt`, `com.apple.private.persona.modify`, `com.apple.private.security.container-manager`, `com.apple.private.security.datavault.controller`, `com.apple.private.security.disk-device-access`, `com.apple.private.usermanagerhelper`, `com.apple.private.vfs.dataless-manipulation`, `com.apple.private.vfs.dataless-resolver`, `com.apple.private.xpc.launchd.userspace-reboot`, `com.apple.private.xpc.launchd.userspace-reboot-now`, `com.apple.private.xpc.persona-creator`, `com.apple.private.xpc.persona-manager`, `com.apple.security.enterprise-volume-access`

</details>

## Files

- `/private/var/db/keybags/persona.kb`: One persona record per user, added at first login. Deleting a user with dscl leaves the record. ([source](https://github.com/taskcluster/taskcluster/issues/9364))

## launchd jobs

- `com.apple.mobile.usermanagerd` (daemon), session: System: `/System/Library/LaunchDaemons/com.apple.mobile.usermanagerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macmini-m4-126 offline — usermanagerd OOM crash loop from stale task-user personas (FB25361234)](https://github.com/taskcluster/community-tc-config/issues/1042) (GitHub, 2026-10-29): Full macOS 26.4 diagnosis with logs, timeline, persona file structure and before and after results.
2. [builder-upgrade: reset oversized persona keybags; require a desktop session on return](https://github.com/mozilla-platform-ops/relops-bootstrap/pull/96) (GitHub, 2026-10-29): Same failure on Mozilla build Macs after a macOS 15 upgrade, with a scripted repair.
3. [generic-worker (macOS multiuser): task user logins hang once \`persona.kb\` grows too large](https://github.com/taskcluster/taskcluster/issues/9364) (GitHub, 2026-10-29): Covers the cause, the persona ID limit and the planned workaround for build workers.
4. [generic-worker: reuse macOS task user UIDs and GeneratedUIDs](https://github.com/taskcluster/taskcluster/pull/9369) (GitHub, 2026-11): Proposes reusing user IDs to stop file growth, and debates drawbacks. Still open when read.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss usermanagerd

Seen it use too much CPU, or know what is missing here? [Open an issue about usermanagerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usermanagerd%3A%20&process=usermanagerd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usermanagerd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/usermanagerd.md)
