---
name: "bootpd"
summary: "Apple's built-in DHCP and BOOTP server, which gives IP addresses to Internet Sharing devices and shared-network virtual machines."
summary_basis: documented
path: "/usr/libexec/bootpd"
kind: daemon
launchd_labels: ["com.apple.bootpd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# bootpd

Apple's built-in DHCP and BOOTP server, which gives IP addresses to Internet Sharing devices and shared-network virtual machines.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Internet Sharing, Virtual machines on a shared (NAT) network, Multipass, Lima, Tart |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about bootpd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22bootpd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=bootpd%3A%20&process=bootpd) |

## What it does

DHCP and BOOTP are off by default and are enabled through /etc/bootpd.plist or command-line options. It does not get this Mac its own address from a router.

**History.** Users report that macOS 26 moved the shared VM network to 192.168.2.0/24 and that manual /etc/bootpd.plist changes were reverted after a reboot.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.bootpd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/bootpd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Shared-network VMs get no IP address, so they may fail to start or be unreachable. ([reported](https://canonical.com/multipass/docs/latest/how-to-guides/troubleshoot/troubleshoot-networking/))
- Internet Sharing devices probably get no automatic IP address. (inferred)

**Supported way to turn it off.** System Settings \> General \> Sharing \> Internet Sharing. VM apps can still use the sharing service when this switch looks off.

## Why it gets busy

- Clients ask for or renew addresses; launchd starts bootpd, which logs each request and reply. ([documented](https://keith.github.io/xcode-man-pages/bootpd.8.html))
- Many short-lived VMs each take a lease. Tart's documentation says about 253 VMs a day can use up the address pool. ([reported](https://tart.run/faq/))

**Normal or not?** bootpd normally appears when a client asks for an address and exits after 5 idle minutes. Multipass says only launchd and bootpd should hold UDP port 67. Check with: sudo lsof -iUDP:67 -n -P

## What you can do

- If VMs get no address, check that "Block all incoming connections" is off in the macOS firewall options, and allow bootpd in any per-app firewall such as Little Snitch. **Risk:** Other services can then accept incoming connections, subject to remaining firewall rules. ([reported](https://canonical.com/multipass/docs/latest/how-to-guides/troubleshoot/troubleshoot-networking/))
- If the firewall still blocks it, run socketfilterfw --add and then --unblock on /usr/libexec/bootpd, both with sudo. **Risk:** Allows incoming connections to a root service. Some Lima users confirmed it, as late as macOS 14.0; another got a path error on 14.0. ([reported](https://github.com/lima-vm/lima/issues/1259))
- If short-lived VMs use up the pool, set DHCPLeaseTimeSecs to 600 in the bootpd dictionary of /Library/Preferences/SystemConfiguration/com.apple.InternetSharing.default.plist. Tart's FAQ has the full command. **Risk:** Persists across reboots, and clients must renew more often. The command writes the bootpd dictionary, so note existing values first. ([reported](https://tart.run/faq/))
- If that does not help, remove the lease database with: sudo rm /var/db/dhcpd\_leases. Tart says it is created again on the next VM run. **Risk:** bootpd loses its record of addresses in use. Running clients could get a changed or conflicting address, so stop VMs first. ([reported](https://tart.run/faq/))

## What it can reach

- **Entitlements:** none.
- **Listening sockets:** `Listeners`.
- **Network:** Answers DHCP requests on UDP port 67 from clients on the interfaces it serves. If set up as a relay, it forwards them to the configured DHCP server.

## Files

- `/etc/bootpd.plist`: Default configuration file. ([source](https://keith.github.io/xcode-man-pages/bootpd.8.html))
- `/var/db/dhcpd_leases`: Dynamic address leases. ([source](https://keith.github.io/xcode-man-pages/bootpd.8.html))
- `/etc/bootptab`: Static IP-to-hardware address bindings. ([source](https://keith.github.io/xcode-man-pages/bootpd.8.html))

## Management profile keys

- `allowInternetSharingModification`: Restrictions payload, macOS 14 or later. When false, users cannot change the Internet Sharing setting; it does not control bootpd directly. ([source](https://developer.apple.com/documentation/devicemanagement/restrictions))

## launchd jobs

- `com.apple.bootpd` (daemon): `/System/Library/LaunchDaemons/bootps.plist`

## Security history

- [CVE-2023-41065](https://support.apple.com/en-gu/120950), fixed in macOS Sonoma 14: An app may be able to read sensitive location information. The entry names the bootp component, which contains bootpd and other code. It does not name bootpd. Apple names the component bootp, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS 26 Tahoe: bridge subnet changed to 192.168.2.0/24, conflicts with local network](https://github.com/canonical/multipass/issues/4383) (GitHub (canonical/multipass), 2025-09-22): macOS 26 subnet change, VPN and local network conflicts, and a QEMU address range workaround.
2. [feat(runner): host VM-DHCP breaker, stop cloning while VMs get no address (default on)](https://github.com/danielraffel/tartci/pull/390) (GitHub (danielraffel/tartci), 2026-10-05): Dated outages on a VM build host where bootpd stopped answering, with logs and recovery steps.
3. [Configure shared networking IP address](https://github.com/utmapp/UTM/issues/3294) (GitHub (utmapp/UTM)): Choosing the VM address range in UTM, updated for macOS 26.4.
4. [shared network mode not working on Mac M1](https://github.com/lima-vm/lima/issues/1259) (GitHub (lima-vm/lima), 2022-12-23): Long thread on VMs without an address, with the firewall workaround and macOS 12 to 14 reports.
5. [Remove the bootpd firewall unblock that runs sudo on macOS](https://github.com/kubernetes/minikube/pull/24219) (GitHub (kubernetes/minikube), 2026-12-09): Why minikube dropped its automatic bootpd firewall fix.

## Not known yet

- Result of removing it

## Discuss bootpd

Seen it use too much CPU, or know what is missing here? [Open an issue about bootpd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=bootpd%3A%20&process=bootpd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22bootpd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/bootpd.md)
