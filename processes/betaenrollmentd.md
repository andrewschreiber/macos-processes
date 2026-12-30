---
name: "betaenrollmentd"
summary: "Background daemon of Apple's Seeding framework that reads and sets whether this Mac is enrolled in an Apple beta software program."
summary_basis: documented
path: "/usr/libexec/betaenrollmentd"
kind: daemon
launchd_labels: ["com.apple.betaenrollmentd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# betaenrollmentd

Background daemon of Apple's Seeding framework that reads and sets whether this Mac is enrolled in an Apple beta software program.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/betaenrollmentd)

## Why it gets busy

- Probably when someone turns beta updates on or off, or picks another beta program. (inferred)
- Probably when a device management service enrolls the Mac in a beta program or removes it. (inferred)

## Is betaenrollmentd a virus?

The genuine betaenrollmentd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.betaenrollmentd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/betaenrollmentd`.

## Can I disable betaenrollmentd?

- Reading or changing beta enrollment would probably fail, including the Beta updates choice in Software Update settings. (inferred)

**Supported way to turn it off.** System Settings \> General \> Software Update \> Info button next to Beta updates \> Off. This stops beta updates. No source says that it stops the daemon.

## What does betaenrollmentd do?

It runs as root, offers the Mach service com.apple.seeding.enrollment-helper to other software, and has entitlements for software update preferences and assets. Apple's man page says it has no configuration options and that users should not run it manually.

**Starts.** On demand.

**Connected with.** Beta updates in Software Update settings, Apple Beta Software Program, AppleSeed for IT.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 8, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.seeding.enrollment-helper`.
- **Network:** It has the entitlement for outgoing connections. Apple says a managed device checks its beta token with the Apple Seeding Server and receives an updated software update configuration; this daemon probably takes part, but Apple does not name it.

<details><summary>All 8 entitlements</summary>

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `application-identifier`
- `com.apple.MobileAsset.SoftwareUpdate`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.private.allow-nsurlsession-proxy`
- `com.apple.private.assets.change-daemon-config`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.softwareupdate.preferences`

</details>

## Management profile keys

- `Beta.ProgramEnrollment (SoftwareUpdateSettings declaration)`: On supervised Macs, Allowed lets users enroll in betas. AlwaysOn lets the organization offer or require programs. AlwaysOff blocks enrollment and unenrolls the Mac. ([source](https://developer.apple.com/documentation/devicemanagement/enrolling-a-device-in-a-beta-program.md))
- `Beta.RequireProgram (SoftwareUpdateSettings declaration)`: Enrolls a supervised Mac automatically in one beta program when ProgramEnrollment is AlwaysOn. Needs a description and an organization token. ([source](https://developer.apple.com/documentation/devicemanagement/enrolling-a-device-in-a-beta-program.md))
- `Beta.OfferPrograms (SoftwareUpdateSettings declaration)`: Lists the organization's beta programs that users can join. Only this one of the three works on unsupervised devices. ([source](https://developer.apple.com/documentation/devicemanagement/enrolling-a-device-in-a-beta-program.md))

## launchd jobs

- `com.apple.betaenrollmentd` (daemon): `/System/Library/LaunchDaemons/com.apple.betaenrollmentd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about betaenrollmentd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=betaenrollmentd%3A%20&process=betaenrollmentd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22betaenrollmentd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
