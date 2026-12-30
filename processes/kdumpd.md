---
name: "kdumpd"
summary: "Receives kernel core dumps that other Macs send over the network when they panic, and saves them as files."
summary_basis: documented
path: "/usr/libexec/kdumpd"
kind: daemon
launchd_labels: ["com.apple.kdumpd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# kdumpd

Receives kernel core dumps that other Macs send over the network when they panic, and saves them as files.

| | |
|---|---|
| Kind | daemon |
| Runs as | nobody |
| Starts | On demand |
| Connected with | Kernel Debug Kit, Kernel extension development, Kernel panic debugging between two Macs |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about kdumpd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kdumpd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kdumpd%3A%20&process=kdumpd) |

## What it does

The panicking Mac is the client and gets the server's address through boot arguments. The server, based on Berkeley tftpd, runs as the low-privilege user nobody, only creates new files and rejects file names that contain a path.

**History.** Apple's Technical Note TN2118 says it is installed by default on Mac OS X 10.3 and later, then started by xinetd. The current man page says to use launchctl.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.kdumpd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/kdumpd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- This Mac cannot receive kernel core dumps from other Macs. (inferred)

## Why it gets busy

- Another Mac panics and sends its kernel core. An Apple manual from the Mac OS X 10.6 era gives dump sizes of 200 MB to 500 MB, or much more. ([documented](https://manualsdump.com/en/manuals/apple-10.6/145821/178))

## What you can do

- If dumps do not arrive, check that the dump directory, by default /var/tmp/PanicDumps, exists; kdumpd needs it to save dumps. **Risk:** None for the check. Saved dumps hold kernel state from the other Mac. ([documented](https://keith.github.io/xcode-man-pages/kdumpd.8.html))
- Check that sudo launchctl list \| grep kdump lists com.apple.kdumpd, which means the job is loaded. **Risk:** None; read-only. ([documented](https://manualsdump.com/en/manuals/apple-10.6/145821/178))
- Make sure the sending Mac can reach this Mac over IPv4 on UDP port 1069. **Risk:** The open port lets other machines on the network send files to this Mac. Keep it to a trusted network. ([documented](https://manualsdump.com/en/manuals/apple-10.6/145821/178))
- Send the dump over built-in or Thunderbolt Ethernet. A 2020 guide says AirPort (Wi-Fi), USB Ethernet and third-party Ethernet interfaces are not supported. **Risk:** None for data. The sending Mac needs a suitable wired port. ([reported](https://steipete.me/posts/2020/network-kernel-core-dump))

## What it can reach

- **Entitlements:** 2, among them Network and iCloud (2). They show what it may do, not what it does.
- **Listening sockets:** `Listener`.
- **Network:** Listens on UDP port 1069. An older Apple technical note says the client sends its kernel memory unencrypted, so anyone able to watch that traffic could read it.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.security.network.client`, `com.apple.security.network.server`

</details>

## Files

- `/var/tmp/PanicDumps`: Default directory for received kernel cores. It must already exist; an argument can set a different one. ([source](https://keith.github.io/xcode-man-pages/kdumpd.8.html))
- `/System/Library/LaunchDaemons/com.apple.kdumpd.plist`: The launchd job for the server. ([source](https://manualsdump.com/en/manuals/apple-10.6/145821/178))

## launchd jobs

- `com.apple.kdumpd` (daemon): `/System/Library/LaunchDaemons/com.apple.kdumpd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Technical Note TN2118](https://discmaster.textfiles.com/file/19409/Dev.CD%20Mar%2005.iso/%20What's%20New/Technical%20Notes%20and%20Q&As/ADC%20Reference%20Library/technotes/tn2004/tn2118.html?html=true) (discmaster.textfiles.com, 2004): Archived Apple note on design, file naming and security risks, with obsolete setup steps.
2. [MacOS Two-machine Kernel Debugging](https://diverto.github.io/2022/03/06/macos-two-Machine-kernel-debugging) (diverto.github.io, 2022-03-06): Full setup on macOS 12, with separate limits for Apple silicon and Intel. Targets need SIP disabled.
3. [Network Kernel Core Dump](https://steipete.me/posts/2020/network-kernel-core-dump) (steipete.me, 2020): Steps for both Macs, including boot arguments and forcing a dump when the client hangs.
4. [Setting Up a Core Dump Server](https://manualsdump.com/en/manuals/apple-10.6/145821/178) (manualsdump.com): Copy of an Apple 10.6 manual page with server requirements, directory permissions and the check command.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem

## Discuss kdumpd

Seen it use too much CPU, or know what is missing here? [Open an issue about kdumpd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kdumpd%3A%20&process=kdumpd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kdumpd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/kdumpd.md)
