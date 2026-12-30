---
name: "seputil"
summary: "Probably a helper that talks to the Secure Enclave's kernel driver. The launchd job com.apple.prngseedd also runs it as root."
summary_basis: inferred
path: "/usr/libexec/seputil"
kind: daemon
launchd_labels: ["com.apple.prngseedd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# seputil

Probably a helper that talks to the Secure Enclave's kernel driver. The launchd job com.apple.prngseedd also runs it as root.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/seputil)

## Is seputil a virus?

The genuine seputil is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.seputil"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/seputil`.

## What does seputil do?

Its entitlements cover Apple's private Secure Enclave manager (applesepmanager) and information about loaded kernel extensions. A developer working with iOS 16 and 17 virtual machines reports that the iOS tool of the same name asks the kernel to load the Secure Enclave firmware during startup, unless the boot loader already has; no source found confirms this on a Mac, or explains the job, whose label suggests a link to random number seeding.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 333 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 3, among them kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All 3 entitlements</summary>

**Kernel and hardware**

- `com.apple.private.kernel.get-kext-info`
- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.private.applesepmanager.allow`

</details>

## launchd jobs

- `com.apple.prngseedd` (daemon): `/System/Library/LaunchDaemons/com.apple.prngseedd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about seputil](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=seputil%3A%20&process=seputil) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22seputil%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
