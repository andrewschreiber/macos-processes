---
name: "lightsoutmanagementd"
summary: "Probably the background service for Lights Out Management, which lets an organization remotely start, shut down or restart supported Macs."
summary_basis: inferred
path: "/usr/libexec/lightsoutmanagementd"
kind: daemon
launchd_labels: ["com.apple.lightsoutmanagementd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# lightsoutmanagementd

Probably the background service for Lights Out Management, which lets an organization remotely start, shut down or restart supported Macs.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/lightsoutmanagementd)

## Normal or not?

It starts at load and is kept alive, so its presence does not by itself show that LOM is set up. A com.apple.lom payload in an installed profile does.

## What you can do

- If LOM commands do nothing, check that both Macs are supported models on the same local subnet, connected by Ethernet, with working IPv6. **Risk:** Checking is harmless; changing network settings on a remote Mac can cut off your access. ([support.apple.com](https://support.apple.com/guide/deployment/dep580cf25bc/web), documented)
- Check that both Macs are enrolled in the same management service, have the LOM payload and trust each other's CA certificate. **Risk:** Replacing the profile or certificates interrupts LOM until both sides match. ([support.apple.com](https://support.apple.com/guide/deployment/dep580cf25bc/web), documented)
- Check that the command's DeviceDNSName matches the device certificate's CommonName, and that the IPv6 addresses come from the LOM setup response. **Risk:** A corrected Reset or PowerOFF command can lose unsaved work on the target Mac. ([developer.apple.com](https://developer.apple.com/documentation/devicemanagement/lom-device-request-command.md), documented)

## Is lightsoutmanagementd a virus?

The genuine lightsoutmanagementd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.lightsoutmanagementd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/lightsoutmanagementd`.

## Can I disable lightsoutmanagementd?

- Probably remote start, shut down and restart through LOM, whether this Mac is Controller or Device. (inferred)

## What does lightsoutmanagementd do?

Apple documents Lights Out Management (LOM) but not this daemon, which runs as root. Its launchd job registers the LOM XPC and watchdog services, and its entitlements cover the restricted LOM network port, Ethernet hardware and the SMC.

**Starts.** At startup, restarted under conditions.

**Connected with.** Lights Out Management (LOM), Device management (MDM), Remote power on, shut down and restart of Mac mini, Mac Studio and Mac Pro.

**History.** Apple lists the LOM payload and commands as available from macOS 11. No source found dates this daemon's first appearance, but a forum post shows it on macOS 12.6.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 10, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.AppleLOM.Watchdog`, `com.apple.AppleLOM.XPC`.
- **Network:** Apple says Controller and Device Macs talk over IPv6 with TLS on the local subnet, using LOM payload certificates. Management service commands reach the Controller through Apple Push Notification service. Forum posts show the daemon listening on TCP port 55555 on macOS 12.6 and LOM traffic on that port on macOS 15.

<details><summary>All 10 entitlements</summary>

**Network and iCloud**

- `com.apple.private.network.restricted.port.lights_out_management`

**Other**

- `com.apple.driver.AppleEthernetAquantiaAqtion.device.extlom`
- `com.apple.i2c-ethernet.control`
- `com.apple.lom.xpc.remote`
- `com.apple.private.applesmc.user-access`
- `com.apple.private.necp.match`
- `com.apple.private.necp.policies`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.security.application-groups`
- `platform-application`

</details>

## Management profile keys

- `com.apple.lom: DeviceCertificateUUID`: Points to this Mac's certificate as a LOM Device, which receives power commands. ([source](https://developer.apple.com/documentation/devicemanagement/lightsoutmanagementlom.md))
- `com.apple.lom: ControllerCertificateUUID`: Points to this Mac's certificate as a LOM Controller, which relays power commands. ([source](https://developer.apple.com/documentation/devicemanagement/lightsoutmanagementlom.md))
- `com.apple.lom: ControllerCACertificateUUIDs`: Lists the CA certificates a Device uses to trust its Controller. ([source](https://support.apple.com/en-au/guide/deployment/dep5e14207f2/web))

## launchd jobs

- `com.apple.lightsoutmanagementd` (daemon): `/System/Library/LaunchDaemons/com.apple.lightsoutmanagementd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [macOS 12.6 LightsOutManagement; address already in use](https://developer.apple.com/forums/thread/717819) (Apple Developer Forums, 2022-10): Logs from failed LOM commands on macOS 12.6 and 15, with port and watchdog details. No Apple reply or fix.
2. [LOM Device Request](https://developer.apple.com/documentation/devicemanagement/lom-device-request-command.md) (Apple Developer Documentation): Apple's power command reference, with a sample request and response and the required access right.

## What is missing

Why it gets busy, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about lightsoutmanagementd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=lightsoutmanagementd%3A%20&process=lightsoutmanagementd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22lightsoutmanagementd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
