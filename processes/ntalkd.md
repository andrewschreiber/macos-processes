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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/ntalkd)

## Normal or not?

Apple's manual says the job is disabled by default and the daemon is never invoked. If it runs, check whether someone enabled it.

## What you can do

- To let the talk command reach users on this Mac, run as root: launchctl load -w /System/Library/LaunchDaemons/ntalk.plist **Risk:** Lets callers post announcements on the terminals of logged-in users. ([keith.github.io](https://keith.github.io/xcode-man-pages/talkd.8.html), documented)
- If the job was enabled and you do not need it, disable it again as root: launchctl unload -w /System/Library/LaunchDaemons/ntalk.plist **Risk:** Others can no longer start talk sessions with users on this Mac. (inferred)

## Is ntalkd a virus?

The genuine ntalkd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ntalkd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ntalkd`.

## Can I disable ntalkd?

- The talk command cannot announce chat requests to users on this Mac or look up waiting invitations. (inferred)

**Supported way to turn it off.** Off by default through the Disabled key in ntalk.plist. The manual documents only the command to enable it.

## What does ntalkd do?

The daemon keeps a table of chat invitations, which a caller's talk client checks before asking it to post an announcement on the other person's terminals. When that person answers, the daemon hands over the address.

**Starts.** On demand.

**Connected with.** talk command in Terminal.

**History.** Apple's manual, dated August 21, 2008, says talkd appeared in 4.3BSD.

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
- **Listening sockets:** `Listeners`.
- **Network:** When enabled, it answers talk clients, on UDP port 518 according to a Columbia University page. The chat itself uses a separate TCP connection between the two clients.

## Files

- `/System/Library/LaunchDaemons/ntalk.plist`: The launchd property list for the daemon, with the Disabled key set to true by default. ([source](https://keith.github.io/xcode-man-pages/talkd.8.html))

## launchd jobs

- `com.apple.ntalkd` (daemon): `/System/Library/LaunchDaemons/ntalk.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [TALKD(8) System Manager's Manual](https://keith.github.io/xcode-man-pages/talkd.8.html) (keith.github.io, 2008-08-21): Web copy of Apple's manual page, with the default state and enable command.
2. [Talk and Ntalk](https://cs.columbia.edu/~hgs/internet/talk.html) (cs.columbia.edu): Explains the talk protocol step by step, including ports and client connections.

## What is missing

Why it gets busy, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about ntalkd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ntalkd%3A%20&process=ntalkd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ntalkd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
