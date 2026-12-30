---
name: "InternetSharing"
summary: "Shares a Mac's internet connection with other devices and builds the shared networks that many virtual machine apps use."
summary_basis: documented
path: "/usr/libexec/InternetSharing"
kind: daemon
launchd_labels: ["com.apple.NetworkSharing"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# InternetSharing

Shares a Mac's internet connection with other devices and builds the shared networks that many virtual machine apps use.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Internet Sharing in System Settings, Virtual machine apps that use shared (NAT) networking, Multipass, Apple container tool |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about InternetSharing](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22InternetSharing%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=InternetSharing%3A%20&process=InternetSharing) |

## What it does

launchd runs it as root through the com.apple.NetworkSharing job. An older version of its man page calls it a NAT and router configuration daemon; developer reports show it also applies port forwarding for vmnet networks, including those of containers.

**History.** On macOS 27.2.1, starting one vmnet network could delete another's running bridge; the reporter confirmed that macOS 27.3 fixed this.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.InternetSharing"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/InternetSharing`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Other devices cannot use the Mac's connection. (inferred)
- Virtual machines on shared networking get no bridge interface, so no IP address by DHCP. ([reported](https://github.com/danielraffel/tartci/issues/1015))
- Apple's container tool commands can hang when the daemon stops responding. ([reported](https://github.com/apple/container/pull/2633))

**Supported way to turn it off.** System Settings \> General \> Sharing \> Internet Sharing. Virtual machine apps can still use the daemon when this is off.

## Why it gets busy

- The last interface on a vmnet network detaches, for example when a container stops, so its bridge is destroyed. ([reported](https://github.com/apple/container/pull/2357))
- Internet Sharing is turned on, so it configures interfaces, DHCP and DNS for clients. ([documented](https://www.unix.com/man-page/osx/8/InternetSharing/))

**Normal or not?** It can run while Internet Sharing looks off; Multipass says this is normal when its instances use the network. A virtual machine that hangs at start or gets no IP address points to a problem.

## What you can do

- If a running virtual machine loses its network when another starts, update to macOS 27.3 or later, which a reporter confirmed fixes this. **Risk:** Needs a restart, which stops running virtual machines. ([reported](https://github.com/nicholas-lonsinger/kernova/issues/2181))
- If new vmnet networks hang, check for a stuck rtadvd process. One developer ended it with sudo kill -9 and the daemon resumed. **Risk:** Force-ends IPv6 router advertisement. Reported on one Intel Mac on macOS 26.7.3. ([reported](https://github.com/apple/container/pull/2633))
- If virtual machines hang at start, one user cleared it with sudo killall -9 InternetSharing; launchd restarts the daemon on demand. **Risk:** Shared connections and virtual machine networks can drop. The user says the problem returned within an hour. ([reported](https://github.com/TablePlus/VMPal-issue-tracker/issues/46))
- If bridge100 is never created, turn Internet Sharing on and off again. One project lists this as a known reset, but not as a verified remedy. **Risk:** Shares the Mac's connection while on. ([reported](https://github.com/danielraffel/tartci/issues/1015))

## What it can reach

- **Entitlements:** 5, among them kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.NetworkSharing`.
- **Network:** It connects clients and virtual machines to the internet through bridge interfaces such as bridge100. No source found describes a remote server that the daemon itself contacts.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `com.apple.networking.ethernet.user-access`

**Other:** `com.apple.discoveryd.dnsproxy`, `com.apple.mDNSResponder.dnsproxy`, `com.apple.pf.allow`

</details>

## Files

- `/Library/Preferences/SystemConfiguration/com.apple.nat.plist`: Internet Sharing settings, per an older man page. ([source](https://www.unix.com/man-page/osx/8/InternetSharing/))
- `/etc/bootpd.plist`: DHCP server (bootpd) configuration. A report shows a subnet entry created by com.apple.NetworkSharing. ([source](https://github.com/canonical/multipass/issues/4581))
- `/etc/bootptab`: DHCP reservations for vmnet networks. A developer saw it emptied when the network stopped. ([source](https://developer.apple.com/forums/tags/vmnet))

## Management profile keys

- `allowInternetSharingModification (com.apple.applicationaccess)`: When false, users cannot change the Internet Sharing setting. Requires macOS 14 or later. Apple's text does not say that it turns sharing off. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.NetworkSharing` (daemon): `/System/Library/LaunchDaemons/com.apple.NetworkSharing.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [A vmnet network starting deletes a running network's bridge when both were given the same bridge name](https://github.com/nicholas-lonsinger/kernova/issues/2181) (GitHub (kernova), 2026-11-30): Log lines for the bridge name collision and the macOS 27.3 recheck.
2. [Stop the vmnet anchor on every helper exit (stacked on \#2357)](https://github.com/apple/container/pull/2633) (GitHub (apple/container), 2026-12-10): Traces a daemon hang to a stuck rtadvd child process, with a spindump and workaround.
3. [VM hangs at "Starting…" when vmnet can't start the local network interface](https://github.com/TablePlus/VMPal-issue-tracker/issues/46) (GitHub (VMPal), 2026-10-12): Symptoms of a hung daemon on macOS 27.0.1, including a stale interface on bridge100.
4. [Pin each vmnet network's bridge with an anchor interface (\#2051)](https://github.com/apple/container/pull/2357) (GitHub (apple/container), 2026-10-06): How bridges are destroyed and reused, and why subnets can stay stranded.
5. [vmnet\_network\_ref loses its DHCP reservations and port-forwarding rules when its last interface leaves](https://developer.apple.com/forums/thread/847642) (Apple Developer Forums, 2026-09): A small reproduction of lost DHCP reservations and port forwarding rules.

## Not known yet

- Result of removing it

## Discuss InternetSharing

Seen it use too much CPU, or know what is missing here? [Open an issue about InternetSharing](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=InternetSharing%3A%20&process=InternetSharing) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22InternetSharing%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/internetsharing.md)
