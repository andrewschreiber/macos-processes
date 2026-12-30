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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Beta updates in Software Update settings, Apple Beta Software Program, AppleSeed for IT |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about betaenrollmentd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22betaenrollmentd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=betaenrollmentd%3A%20&process=betaenrollmentd) |

## What it does

It runs as root, offers the Mach service com.apple.seeding.enrollment-helper to other software, and has entitlements for software update preferences and assets. Apple's man page says it has no configuration options and that users should not run it manually.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.betaenrollmentd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/betaenrollmentd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Reading or changing beta enrollment would probably fail, including the Beta updates choice in Software Update settings. (inferred)

**Supported way to turn it off.** System Settings \> General \> Software Update \> Info button next to Beta updates \> Off. This stops beta updates. No source says that it stops the daemon.

## Why it gets busy

- Probably when someone turns beta updates on or off, or picks another beta program. (inferred)
- Probably when a device management service enrolls the Mac in a beta program or removes it. (inferred)

## What it can reach

- **Entitlements:** 8, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.seeding.enrollment-helper`.
- **Network:** It has the entitlement for outgoing connections. Apple says a managed device checks its beta token with the Apple Seeding Server and receives an updated software update configuration; this daemon probably takes part, but Apple does not name it.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.MobileAsset.SoftwareUpdate`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.private.allow-nsurlsession-proxy`, `com.apple.private.assets.change-daemon-config`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.softwareupdate.preferences`

</details>

## Management profile keys

- `Beta.ProgramEnrollment (SoftwareUpdateSettings declaration)`: On supervised Macs, Allowed lets users enroll in betas. AlwaysOn lets the organization offer or require programs. AlwaysOff blocks enrollment and unenrolls the Mac. ([source](https://developer.apple.com/documentation/devicemanagement/enrolling-a-device-in-a-beta-program.md))
- `Beta.RequireProgram (SoftwareUpdateSettings declaration)`: Enrolls a supervised Mac automatically in one beta program when ProgramEnrollment is AlwaysOn. Needs a description and an organization token. ([source](https://developer.apple.com/documentation/devicemanagement/enrolling-a-device-in-a-beta-program.md))
- `Beta.OfferPrograms (SoftwareUpdateSettings declaration)`: Lists the organization's beta programs that users can join. Only this one of the three works on unsupervised devices. ([source](https://developer.apple.com/documentation/devicemanagement/enrolling-a-device-in-a-beta-program.md))

## launchd jobs

- `com.apple.betaenrollmentd` (daemon): `/System/Library/LaunchDaemons/com.apple.betaenrollmentd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss betaenrollmentd

Seen it use too much CPU, or know what is missing here? [Open an issue about betaenrollmentd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=betaenrollmentd%3A%20&process=betaenrollmentd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22betaenrollmentd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/betaenrollmentd.md)
