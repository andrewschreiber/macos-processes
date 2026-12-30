---
name: "xartstorageremoted"
summary: "Handles save and fetch requests from the Mac's coprocessor; Apple says multiple partitions and multiple users require it."
summary_basis: documented
path: "/usr/libexec/xartstorageremoted"
kind: daemon
launchd_labels: ["com.apple.xartstorageremoted"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# xartstorageremoted

Handles save and fetch requests from the Mac's coprocessor; Apple says multiple partitions and multiple users require it.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/xartstorageremoted)

## Normal or not?

The man page says launchd should run it on request, but in macOS 27.3 its job is set to stay alive, so seeing it run as root from /usr/libexec is expected.

## Is xartstorageremoted a virus?

The genuine xartstorageremoted is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.xartstorageremoted"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/xartstorageremoted`.

## Can I disable xartstorageremoted?

- Support for multiple partitions and multiple users; Apple's man page says it must not be unloaded. ([unix.com](https://www.unix.com/man_page/mojave/8/xartstorageremoted/), documented)
- Coprocessor save and fetch requests would probably go unanswered. (inferred)

## What does xartstorageremoted do?

The Eclectic Light Company says the requests come from T1 and T2 chips, and describes xART as anti-replay technology built into the Secure Enclave. Apple's man page does not say what data is saved, and a private entitlement's name points to the internal coprocessor network.

**Starts.** Restarted under conditions.

**History.** The man page is dated June 6, 2016. The Eclectic Light Company calls this daemon the first appearance of xART on Macs.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1, among them Network and iCloud (1). They show what it may do, not what it does.
- **Network:** In an older Ask Different thread, users reported it listening on TCP port 61500, in one case on all interfaces; we could not confirm that port for current macOS versions.

<details><summary>All 1 entitlement</summary>

**Network and iCloud**

- `com.apple.private.network.intcoproc.restricted`

</details>

## launchd jobs

- `com.apple.xartstorageremoted` (daemon): `/System/Library/LaunchDaemons/com.apple.xartstorageremoted.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about xartstorageremoted](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=xartstorageremoted%3A%20&process=xartstorageremoted) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22xartstorageremoted%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
