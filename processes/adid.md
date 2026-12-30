---
name: "adid"
summary: "Probably the background service for Apple's private CoreADI framework, which outside researchers link to device provisioning and Apple Account one-time codes."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CoreADI.framework/adid"
kind: daemon
launchd_labels: ["com.apple.adid"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# adid

Probably the background service for Apple's private CoreADI framework, which outside researchers link to device provisioning and Apple Account one-time codes.

macOS 13 to 27 · Macs and VMs · daemon, runs as \_fpsd

[Web page with charts](https://usesour.com/docs/macos/adid)

## Is adid a virus?

The genuine adid is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.adid"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreADI.framework/adid`.

## What does adid do?

Apple does not document this daemon, which launchd keeps alive under the \_fpsd system account and whose two entitlements give access to FairPlay kernel interfaces. Third-party research ties the ADI library family to sign-in codes but does not name this daemon, so the link is an inference.

**Starts.** Restarted under conditions.

**History.** A developer's blog post from May 2019 shows adid at the same path inside CoreADI.framework, but no source found says when it first appeared.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 2, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.adid`.

<details><summary>All 2 entitlements</summary>

**Kernel and hardware**

- `com.apple.private.FairPlayIOKitUserClient.access`

**Other**

- `AvpFairPlayUserClient.access`

</details>

## launchd jobs

- `com.apple.adid` (daemon): `/System/Library/LaunchDaemons/com.apple.adid.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about adid](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=adid%3A%20&process=adid) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22adid%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
