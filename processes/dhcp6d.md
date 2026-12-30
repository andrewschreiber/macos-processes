---
name: "dhcp6d"
summary: "A small DHCPv6 server that gives network settings, but not IPv6 addresses, to devices using this Mac's Internet Sharing."
summary_basis: documented
path: "/usr/libexec/dhcp6d"
kind: daemon
launchd_labels: ["com.apple.dhcp6d"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# dhcp6d

A small DHCPv6 server that gives network settings, but not IPv6 addresses, to devices using this Mac's Internet Sharing.

| | |
|---|---|
| Kind | daemon |
| Runs as | nobody |
| Starts | Kept running by launchd |
| Connected with | Internet Sharing |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about dhcp6d](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dhcp6d%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dhcp6d%3A%20&process=dhcp6d) |

## What it does

The server is stateless: Apple's source code handles only Information-Request messages and ignores other DHCPv6 message types. It replies with the options the client asked for, such as DNS servers, if they are in its configuration file.

**History.** Apple's source file says it was created on August 28, 2018; the man page is dated January 7, 2019.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.dhcp6d"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/dhcp6d`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Devices sharing this Mac's connection would probably not get DNS servers or other options over DHCPv6. ([inferred](https://raw.githubusercontent.com/apple-oss-distributions/bootp/main/dhcp6d.tproj/DHCPv6Server.c))

**Supported way to turn it off.** System Settings \> General \> Sharing \> Internet Sharing

## Why it gets busy

**Normal or not?** Apple's published launchd job is marked disabled, runs as the user nobody, and is kept alive once loaded. The man page ties it to Internet Sharing, so check whether that feature is on if you see it.

## What it can reach

- **Entitlements:** none.
- **Network:** It listens on the DHCPv6 server port and replies only on the interfaces enabled in its configuration. Apple's source shows it answering client requests, not contacting an internet service.

## Files

- `/Library/Preferences/SystemConfiguration/com.apple.dhcp6d.plist`: Configuration: enabled interfaces, options to hand out, and a verbose logging switch. ([source](https://raw.githubusercontent.com/apple-oss-distributions/bootp/main/dhcp6d.tproj/DHCPv6Server.c))
- `/var/db/com.apple.dhcp6d.plist`: Stores the DUID, the server's identifier in its replies. ([source](https://raw.githubusercontent.com/apple-oss-distributions/bootp/main/dhcp6d.tproj/DHCPv6Server.c))

## launchd jobs

- `com.apple.dhcp6d` (daemon): `/System/Library/LaunchDaemons/com.apple.dhcp6d.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [DHCPv6Server.c](https://raw.githubusercontent.com/apple-oss-distributions/bootp/main/dhcp6d.tproj/DHCPv6Server.c) (Apple open source on GitHub): Apple's code shows the requests it answers, its configuration keys, and its files.

## Not known yet

- Result of removing it
- Why it gets busy
- Fixes specific to this process

## Discuss dhcp6d

Seen it use too much CPU, or know what is missing here? [Open an issue about dhcp6d](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dhcp6d%3A%20&process=dhcp6d) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dhcp6d%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/dhcp6d.md)
