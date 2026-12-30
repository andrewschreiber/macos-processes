---
name: "corercd"
summary: "Probably the background service for CoreRC, an Apple framework it links; no public source found says what it does."
summary_basis: inferred
path: "/usr/libexec/corercd"
kind: daemon
launchd_labels: ["com.apple.corercd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# corercd

Probably the background service for CoreRC, an Apple framework it links; no public source found says what it does.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/corercd)

## Is corercd a virus?

The genuine corercd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.corercd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/corercd`.

## What does corercd do?

A root daemon run by launchd and reachable through the Mach service com.apple.corercd, it has entitlements for TapToRadarKit and certain IOKit user clients (connections to kernel drivers), so it probably talks to a driver. Apple has no man page for it.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 3, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.corercd`.

<details><summary>All 3 entitlements</summary>

**Kernel and hardware**

- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.TapToRadarKit.service-access`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.corercd` (daemon): `/System/Library/LaunchDaemons/com.apple.corercd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about corercd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corercd%3A%20&process=corercd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corercd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
