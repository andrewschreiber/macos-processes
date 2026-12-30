---
name: "pfd"
summary: "Lets apps and system services configure the kernel's network firewall and Internet Sharing. Runs in the background as root."
summary_basis: documented
path: "/usr/libexec/pfd"
kind: daemon
launchd_labels: ["com.apple.pfd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# pfd

Lets apps and system services configure the kernel's network firewall and Internet Sharing. Runs in the background as root.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Internet Sharing, Packet Filter (PF) firewall rules, Network Link Conditioner |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about pfd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22pfd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=pfd%3A%20&process=pfd) |

## What it does

Apple's man page says launchd starts pfd and that it is not meant to be run by hand. A book chapter on macOS internals says clients send rule changes through the private PacketFilter framework to com.apple.pfd, and pfd turns them into control calls to the kernel's Packet Filter (PF).

**History.** The man page is dated May 10, 2017, and a macOS Mojave copy is online. No source found says when pfd first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.pfd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/pfd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Internet Sharing would probably fail to set up its network rules, because pfd is the documented interface to that subsystem. ([inferred](https://www.unix.com/man_page/mojave/8/pfd/))
- Network Link Conditioner would probably fail to apply its limits, because its daemon is reported to send requests through pfd. ([inferred](https://newosxbook.com/bonus/vol1ch16.html))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.pfd`.

## launchd jobs

- `com.apple.pfd` (daemon): `/System/Library/LaunchDaemons/com.apple.pfd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\*OS Internals, Volume I, Chapter 16: Darwin Networking](https://newosxbook.com/bonus/vol1ch16.html) (newosxbook.com): Explains how the PacketFilter framework, pfd, the kernel and nlcd fit together.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss pfd

Seen it use too much CPU, or know what is missing here? [Open an issue about pfd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=pfd%3A%20&process=pfd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22pfd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/pfd.md)
