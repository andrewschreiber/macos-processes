---
name: "ftp-proxy"
summary: "Relays old-style FTP connections redirected by the packet filter (pf), helping data connections get through network address translation."
summary_basis: documented
path: "/usr/libexec/ftp-proxy"
kind: daemon
launchd_labels: ["com.apple.ftp-proxy"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ftp-proxy

Relays old-style FTP connections redirected by the packet filter (pf), helping data connections get through network address translation.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_ftp |
| Starts | On demand |
| Connected with | Internet Sharing, FTP clients on a network shared by the Mac |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ftp-proxy](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ftp-proxy%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ftp-proxy%3A%20&process=ftp-proxy) |

## What it does

It is not an FTP server that shares files from the Mac. Apple's man page says it needs a packet filter anchor named com.apple/100.InternetSharing/ftp-proxy, which ties it to Internet Sharing, and its launchd job runs as the \_ftp user.

**History.** An October 2013 mailing list post says the launchd job was already present in OS X 10.8.5.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ftp-proxy"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ftp-proxy`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- FTP transfers that need the proxy, mainly active mode, would probably fail for devices using this Mac's Internet Sharing. (inferred)

## Why it gets busy

- Probably only when a client on a network shared by this Mac opens FTP connections. (inferred)

**Normal or not?** A listener on localhost port 8021 can belong to this job. In a 2013 report, lsof showed it as launchd (PID 1, root) under intu-ec-client, which is only the port's registered label.

## What you can do

- If your own server cannot use port 8021, move it to another port, as a FreeSWITCH user did in event\_socket.conf.xml, leaving Apple's job alone. **Risk:** Your server's clients will probably need the new port. ([reported](https://lists.freeswitch.org/pipermail/freeswitch-users/2013-October/100619.html))

## What it can reach

- **Entitlements:** 1, among them Network and iCloud (1). They show what it may do, not what it does.
- **Listening sockets:** `Listeners`.
- **Network:** Receives redirected FTP control connections, then connects to the FTP server the client asked for. Users report a listener on localhost TCP port 8021. Data connections use ports 49152 to 65535 by default.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.NetworkSharing.allow`

</details>

## Files

- `/System/Library/LaunchDaemons/com.apple.ftp-proxy.plist`: The launchd job. A user reported that it defines a listener on localhost port 8021. ([source](https://lists.freeswitch.org/pipermail/freeswitch-users/2013-October/100619.html))

## launchd jobs

- `com.apple.ftp-proxy` (daemon): `/System/Library/LaunchDaemons/com.apple.ftp-proxy.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[Freeswitch-users\] ftp-proxy interferes with event\_socket on mac os x 10.8.5](https://lists.freeswitch.org/pipermail/freeswitch-users/2013-October/100619.html) (lists.freeswitch.org, 2013-10-16): Traces a port 8021 conflict to this job and avoids it by changing the other program's port.
2. [FTP-PROXY(8) System Manager's Manual](https://keith.github.io/xcode-man-pages/ftp-proxy.8.html) (keith.github.io): Copy of the macOS man page, with all options, a pf redirect example and known limits.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss ftp-proxy

Seen it use too much CPU, or know what is missing here? [Open an issue about ftp-proxy](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ftp-proxy%3A%20&process=ftp-proxy) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ftp-proxy%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ftp-proxy.md)
