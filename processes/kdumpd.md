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

macOS 13 to 27 · Not seen running yet · daemon, runs as nobody

[Web page with charts](https://usesour.com/docs/macos/kdumpd)

## Why it gets busy

- Another Mac panics and sends its kernel core. An Apple manual from the Mac OS X 10.6 era gives dump sizes of 200 MB to 500 MB, or much more. ([manualsdump.com](https://manualsdump.com/en/manuals/apple-10.6/145821/178), documented)

## What you can do

- If dumps do not arrive, check that the dump directory, by default /var/tmp/PanicDumps, exists; kdumpd needs it to save dumps. **Risk:** None for the check. Saved dumps hold kernel state from the other Mac. ([keith.github.io](https://keith.github.io/xcode-man-pages/kdumpd.8.html), documented)
- Check that sudo launchctl list \| grep kdump lists com.apple.kdumpd, which means the job is loaded. **Risk:** None; read-only. ([manualsdump.com](https://manualsdump.com/en/manuals/apple-10.6/145821/178), documented)
- Make sure the sending Mac can reach this Mac over IPv4 on UDP port 1069. **Risk:** The open port lets other machines on the network send files to this Mac. Keep it to a trusted network. ([manualsdump.com](https://manualsdump.com/en/manuals/apple-10.6/145821/178), documented)
- Send the dump over built-in or Thunderbolt Ethernet. A 2020 guide says AirPort (Wi-Fi), USB Ethernet and third-party Ethernet interfaces are not supported. **Risk:** None for data. The sending Mac needs a suitable wired port. ([steipete.me](https://steipete.me/posts/2020/network-kernel-core-dump), reported)

## Is kdumpd a virus?

The genuine kdumpd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.kdumpd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/kdumpd`.

## Can I disable kdumpd?

- This Mac cannot receive kernel core dumps from other Macs. (inferred)

## What does kdumpd do?

The panicking Mac is the client and gets the server's address through boot arguments. The server, based on Berkeley tftpd, runs as the low-privilege user nobody, only creates new files and rejects file names that contain a path.

**Starts.** On demand.

**Connected with.** Kernel Debug Kit, Kernel extension development, Kernel panic debugging between two Macs.

**History.** Apple's Technical Note TN2118 says it is installed by default on Mac OS X 10.3 and later, then started by xinetd. The current man page says to use launchctl.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 2, among them Network and iCloud (2). They show what it may do, not what it does.
- **Listening sockets:** `Listener`.
- **Network:** Listens on UDP port 1069. An older Apple technical note says the client sends its kernel memory unencrypted, so anyone able to watch that traffic could read it.

<details><summary>All 2 entitlements</summary>

**Network and iCloud**

- `com.apple.security.network.client`
- `com.apple.security.network.server`

</details>

## Files

- `/var/tmp/PanicDumps`: Default directory for received kernel cores. It must already exist; an argument can set a different one. ([source](https://keith.github.io/xcode-man-pages/kdumpd.8.html))
- `/System/Library/LaunchDaemons/com.apple.kdumpd.plist`: The launchd job for the server. ([source](https://manualsdump.com/en/manuals/apple-10.6/145821/178))

## launchd jobs

- `com.apple.kdumpd` (daemon): `/System/Library/LaunchDaemons/com.apple.kdumpd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Technical Note TN2118](https://discmaster.textfiles.com/file/19409/Dev.CD%20Mar%2005.iso/%20What's%20New/Technical%20Notes%20and%20Q&As/ADC%20Reference%20Library/technotes/tn2004/tn2118.html?html=true) (discmaster.textfiles.com, 2004): Archived Apple note on design, file naming and security risks, with obsolete setup steps.
2. [MacOS Two-machine Kernel Debugging](https://diverto.github.io/2022/03/06/macos-two-Machine-kernel-debugging) (diverto.github.io, 2022-03-06): Full setup on macOS 12, with separate limits for Apple silicon and Intel. Targets need SIP disabled.
3. [Network Kernel Core Dump](https://steipete.me/posts/2020/network-kernel-core-dump) (steipete.me, 2020): Steps for both Macs, including boot arguments and forcing a dump when the client hangs.
4. [Setting Up a Core Dump Server](https://manualsdump.com/en/manuals/apple-10.6/145821/178) (manualsdump.com): Copy of an Apple 10.6 manual page with server requirements, directory permissions and the check command.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about kdumpd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kdumpd%3A%20&process=kdumpd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kdumpd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
