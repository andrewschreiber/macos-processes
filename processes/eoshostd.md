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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about eoshostd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22eoshostd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=eoshostd%3A%20&process=eoshostd) |

## What it does

launchd runs it as root, with no Mach services, and it links Apple's private EmbeddedOSSupportHost and CrashReporterSupport frameworks, which suggests that it deals with an embedded OS and its crash reports. Its entitlements cover battery power assertions, kernel panics and a restricted network link that appears to lead to an internal coprocessor, but their use is undocumented.

**History.** It predates macOS 27: a list of launchd jobs generated on macOS 10.15 Catalina already includes com.apple.eoshostd. The version that introduced it is not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.eoshostd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/eoshostd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 3, among them kernel and hardware (2), Network and iCloud (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.private.iokit.assertonbattery`, `com.apple.private.kernel.panic`

**Network and iCloud:** `com.apple.private.network.intcoproc.restricted`

</details>

## launchd jobs

- `com.apple.eoshostd` (daemon): `/System/Library/LaunchDaemons/com.apple.eoshostd.plist`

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

## Discuss eoshostd

Seen it use too much CPU, or know what is missing here? [Open an issue about eoshostd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=eoshostd%3A%20&process=eoshostd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22eoshostd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/eoshostd.md)
