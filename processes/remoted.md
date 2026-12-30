---
name: "remoted"
summary: "Remote Service Discovery daemon: finds remote devices and services, and holds connections to devices such as a paired iPhone."
summary_basis: documented
path: "/usr/libexec/remoted"
kind: daemon
launchd_labels: ["com.apple.remoted"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# remoted

Remote Service Discovery daemon: finds remote devices and services, and holds connections to devices such as a paired iPhone.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Kept running by launchd |
| Connected with | Xcode and devicectl with a physical iPhone or iPad, iPhone and iPad pairing for development |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about remoted](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22remoted%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=remoted%3A%20&process=remoted) |

## What it does

launchd runs it as root and keeps it alive; according to pymobiledevice3, local processes register services with it for clients on other devices and can ask it to look for newly connected devices. Its Mach service names and entitlements also refer to CoreDevice and virtualization, but no source found explains the virtualization part.

**History.** The man page is dated August 26, 2019. pymobiledevice3 reports that from iOS 17, developer services that once went through lockdownd are reached through remoted.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.remoted"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/remoted`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.15 s in the first hour after startup |
| Wakeups, idle desktop | 55 in 30 minutes |
| Memory, login screen | 2.4 MB (4 runs) |
| CPU time, minimal VM image | 3.61 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- If remoted loses its iPhone connection and stops reconnecting, devicectl has incomplete device information until remoted restarts. ([reported](https://github.com/doronz88/pymobiledevice3/pull/1995))
- Discovery of remote devices and services by other macOS processes probably stops. (inferred)

## Why it gets busy

- pymobiledevice3 opens a discovery connection to the same iPhone with the identity of remoted. The device drops remoted, which reconnects about a second later; this can repeat for a few rounds. ([reported](https://github.com/doronz88/pymobiledevice3/pull/1995))

**Normal or not?** One MacRumors user saw small packets sent and received every few seconds with sharing off; a reply called it a standard part of macOS. Another user saw no network activity from it on an older Mac.

## What you can do

- To force a reconnect to a device, for example to see tunnel details in the log, run: sudo pkill -9 remoted. **Risk:** Probably drops current device connections, so a debug session or file transfer may fail. ([reported](https://github.com/doronz88/pymobiledevice3/blob/master/misc/RemoteXPC.md))
- Update pymobiledevice3 to a version that includes pull request 1995, which stops it from competing with remoted for the device connection. **Risk:** Userspace tunnel becomes the default on macOS; the web inspector check then returns unknown without --native. ([reported](https://github.com/doronz88/pymobiledevice3/pull/1995))

## What it can reach

- **Entitlements:** 13, among them credentials and keys (5), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.remoted`, `com.apple.remoted.compute-platform`, `com.apple.remoted.control`.
- **Network:** Opens a RemoteXPC connection to the service discovery endpoint of Apple devices it finds, to list their services. pymobiledevice3 reports that it browses with Bonjour and that the device port is 58783. With newer iPhones the connection can run through a tunnel.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.access-keychain-keys`, `com.apple.keystore.filevault`, `com.apple.keystore.sik.access`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Network and iCloud:** `com.apple.private.network.intcoproc.restricted`

**Other:** `com.apple.developer.hardened-process`, `com.apple.mobileactivationd.spi`, `com.apple.private.RemoteServiceDiscovery.device-admin`, `com.apple.private.virtualization.private-vsock`, `com.apple.private.vsock`, `com.apple.security.attestation.access`, `com.apple.security.exception.files.absolute-path.read-only`

</details>

## launchd jobs

- `com.apple.remoted` (daemon): `/System/Library/LaunchDaemons/com.apple.remoted.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Stop competing with remoted for the device's RSD connection](https://github.com/doronz88/pymobiledevice3/pull/1995) (GitHub, 2026-09-30): Test results on why the iPhone connection drops and devicectl then loses device details.
2. [Physical device: "CoreDevice service directory port was not found" when netstat hides sockets and \`log show\` takes \>8 s](https://github.com/cameroncooke/AXe/issues/91) (GitHub, 2026-11-12): How to find the remoted connection to a device tunnel, and why netstat can hide it on macOS 27.2.1.
3. [RemoteXPC notes in pymobiledevice3](https://github.com/doronz88/pymobiledevice3/blob/master/misc/RemoteXPC.md) (GitHub): Protocol, pairing and tunnel steps between a Mac and an iPhone since iOS 17.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss remoted

Seen it use too much CPU, or know what is missing here? [Open an issue about remoted](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=remoted%3A%20&process=remoted) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22remoted%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/remoted.md)
