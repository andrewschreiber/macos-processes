---
name: "powerdatad"
summary: "Probably handles power and energy data and passes some of it to Apple's logging frameworks. Apple does not document it."
summary_basis: inferred
path: "/usr/libexec/powerdatad"
kind: daemon
launchd_labels: ["com.apple.powerdatad"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# powerdatad

Probably handles power and energy data and passes some of it to Apple's logging frameworks. Apple does not document it.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/powerdatad)

## Is powerdatad a virus?

The genuine powerdatad is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.powerdatad"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/powerdatad`.

## What does powerdatad do?

This root launchd daemon offers the Mach service com.apple.powerdatad and links PowerLog, CoreAnalytics and IOKit, which suggests that it reads hardware data and records power events or statistics. Its entitlements include com.apple.griddata.allow and a location identity, but no public source found explains their use.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 13, among them protected system storage (1), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.powerdatad`.
- **Network:** Its com.apple.security.network.client entitlement allows outgoing connections. The servers it contacts, if any, are not known.

<details><summary>All 13 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.SoC`

**Kernel and hardware**

- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `com.apple.griddata.allow`
- `com.apple.locationd.effective_bundle`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.ts.mobile-keybag-access`
- `platform-application`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.powerdatad` (daemon): `/System/Library/LaunchDaemons/com.apple.powerdatad.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about powerdatad](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=powerdatad%3A%20&process=powerdatad) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22powerdatad%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
