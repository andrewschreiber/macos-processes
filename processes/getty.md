---
name: "getty"
summary: "Opens a terminal line, shows a login prompt and passes the user name to the login program."
summary_basis: documented
path: "/usr/libexec/getty"
kind: daemon
launchd_labels: ["com.apple.getty"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# getty

Opens a terminal line, shows a login prompt and passes the user name to the login program.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/getty)

## Is getty a virus?

The genuine getty is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.getty"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/getty`.

## Can I disable getty?

- The text login prompt on getty's terminal line would probably not appear. (inferred)

## What does getty do?

It uses built-in defaults if /etc/gettytab is missing, and can clear the screen and time out if nobody enters a name. On macOS 27.3 its own launchd job, com.apple.getty, runs as root and is kept alive.

**Starts.** Kept running by launchd.

**Connected with.** Text-mode login, Serial console login.

**History.** The man page says getty first appeared in Version 3 AT&T UNIX.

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

## Files

- `/etc/gettytab`: Terminal line types, which getty reads to set up the line, banner and prompt. ([source](https://leancrew.com/all-this/man/man8/getty.html))
- `/etc/ttys`: Lists terminal devices; an entry's second field is the line's command, usually getty. ([source](https://leancrew.com/all-this/man/man5/ttys.html))

## launchd jobs

- `com.apple.getty` (daemon): `/System/Library/LaunchDaemons/com.apple.getty.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [TTYS(5) File Formats Manual](https://leancrew.com/all-this/man/man5/ttys.html) (leancrew.com): Copy of the macOS ttys man page, with fields and on/off flags.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about getty](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=getty%3A%20&process=getty) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22getty%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
