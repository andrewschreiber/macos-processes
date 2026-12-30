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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about seputil](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22seputil%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=seputil%3A%20&process=seputil) |

## What it does

Its entitlements cover Apple's private Secure Enclave manager (applesepmanager) and information about loaded kernel extensions. A developer working with iOS 16 and 17 virtual machines reports that the iOS tool of the same name asks the kernel to load the Secure Enclave firmware during startup, unless the boot loader already has; no source found confirms this on a Mac, or explains the job, whose label suggests a link to random number seeding.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.seputil"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/seputil`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 333 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 3, among them kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.private.kernel.get-kext-info`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.private.applesepmanager.allow`

</details>

## launchd jobs

- `com.apple.prngseedd` (daemon): `/System/Library/LaunchDaemons/com.apple.prngseedd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss seputil

Seen it use too much CPU, or know what is missing here? [Open an issue about seputil](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=seputil%3A%20&process=seputil) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22seputil%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/seputil.md)
