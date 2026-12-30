---
name: "ntalkd"
summary: "Server for the old Unix talk command that tells a logged-in user someone wants to start a terminal chat."
summary_basis: documented
path: "/usr/libexec/ntalkd"
kind: daemon
launchd_labels: ["com.apple.ntalkd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ntalkd

Server for the old Unix talk command that tells a logged-in user someone wants to start a terminal chat.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | talk command in Terminal |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ntalkd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ntalkd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ntalkd%3A%20&process=ntalkd) |

## What it does

The daemon keeps a table of chat invitations, which a caller's talk client checks before asking it to post an announcement on the other person's terminals. When that person answers, the daemon hands over the address.

**History.** Apple's manual, dated August 21, 2008, says talkd appeared in 4.3BSD.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ntalkd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ntalkd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The talk command cannot announce chat requests to users on this Mac or look up waiting invitations. (inferred)

**Supported way to turn it off.** Off by default through the Disabled key in ntalk.plist. The manual documents only the command to enable it.

## Why it gets busy

**Normal or not?** Apple's manual says the job is disabled by default and the daemon is never invoked. If it runs, check whether someone enabled it.

## What you can do

- To let the talk command reach users on this Mac, run as root: launchctl load -w /System/Library/LaunchDaemons/ntalk.plist **Risk:** Lets callers post announcements on the terminals of logged-in users. ([documented](https://keith.github.io/xcode-man-pages/talkd.8.html))
- If the job was enabled and you do not need it, disable it again as root: launchctl unload -w /System/Library/LaunchDaemons/ntalk.plist **Risk:** Others can no longer start talk sessions with users on this Mac. (inferred)

## What it can reach

- **Entitlements:** none.
- **Listening sockets:** `Listeners`.
- **Network:** When enabled, it answers talk clients, on UDP port 518 according to a Columbia University page. The chat itself uses a separate TCP connection between the two clients.

## Files

- `/System/Library/LaunchDaemons/ntalk.plist`: The launchd property list for the daemon, with the Disabled key set to true by default. ([source](https://keith.github.io/xcode-man-pages/talkd.8.html))

## launchd jobs

- `com.apple.ntalkd` (daemon): `/System/Library/LaunchDaemons/ntalk.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [TALKD(8) System Manager's Manual](https://keith.github.io/xcode-man-pages/talkd.8.html) (keith.github.io, 2008-08-21): Web copy of Apple's manual page, with the default state and enable command.
2. [Talk and Ntalk](https://cs.columbia.edu/~hgs/internet/talk.html) (cs.columbia.edu): Explains the talk protocol step by step, including ports and client connections.

## Not known yet

- Result of removing it
- Why it gets busy

## Discuss ntalkd

Seen it use too much CPU, or know what is missing here? [Open an issue about ntalkd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ntalkd%3A%20&process=ntalkd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ntalkd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ntalkd.md)
