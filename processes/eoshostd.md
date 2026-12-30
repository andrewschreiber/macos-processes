---
name: "eoshostd"
summary: "Probably the Mac-side helper for the embedded operating system on Apple's companion chip; undocumented by Apple and unexplained in any source found."
summary_basis: inferred
path: "/usr/libexec/eoshostd"
kind: daemon
launchd_labels: ["com.apple.eoshostd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# eoshostd

Probably the Mac-side helper for the embedded operating system on Apple's companion chip; undocumented by Apple and unexplained in any source found.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/eoshostd)

## Is eoshostd a virus?

The genuine eoshostd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.eoshostd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/eoshostd`.

## What does eoshostd do?

launchd runs it as root, with no Mach services, and it links Apple's private EmbeddedOSSupportHost and CrashReporterSupport frameworks, which suggests that it deals with an embedded OS and its crash reports. Its entitlements cover battery power assertions, kernel panics and a restricted network link that appears to lead to an internal coprocessor, but their use is undocumented.

**Starts.** On demand.

**History.** It predates macOS 27: a list of launchd jobs generated on macOS 10.15 Catalina already includes com.apple.eoshostd. The version that introduced it is not confirmed.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 3, among them kernel and hardware (2), Network and iCloud (1). They show what it may do, not what it does.

<details><summary>All 3 entitlements</summary>

**Kernel and hardware**

- `com.apple.private.iokit.assertonbattery`
- `com.apple.private.kernel.panic`

**Network and iCloud**

- `com.apple.private.network.intcoproc.restricted`

</details>

## launchd jobs

- `com.apple.eoshostd` (daemon): `/System/Library/LaunchDaemons/com.apple.eoshostd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about eoshostd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=eoshostd%3A%20&process=eoshostd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22eoshostd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
