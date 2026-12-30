---
name: "mediaanalysisd-access"
summary: "Probably a small Apple helper that passes requests or results between other software and the Mac's photo and video analysis system."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MediaAnalysisAccess.framework/Versions/A/XPCServices/mediaanalysisd-access.xpc/Contents/MacOS/mediaanalysisd-access"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mediaanalysisd-access

Probably a small Apple helper that passes requests or results between other software and the Mac's photo and video analysis system.

macOS 13 to 27 · Macs and VMs · XPC service, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/mediaanalysisd-access)

## Why is mediaanalysisd-access using so much CPU?

- An Apple Community user reported high CPU time from this process and mediaanalysisd on a laptop that was warm each morning; the cause is not known. ([discussions-jp-prz.apple.com](https://web.archive.org/web/20261116222456/https://discussions.apple.com/thread/255858610), reported, not rechecked)

## Is mediaanalysisd-access a virus?

The genuine mediaanalysisd-access is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mediaanalysisd-access"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MediaAnalysisAccess.framework/Versions/A/XPCServices/mediaanalysisd-access.xpc/Contents/MacOS/mediaanalysisd-access`.

## What does mediaanalysisd-access do?

This XPC service in Apple's private, undocumented MediaAnalysisAccess framework has no known launchd job, which fits a helper started on demand. It links CoreSpotlight and holds an entitlement for Spotlight photo attributes, so it probably reads or writes photo data in the Spotlight index, and it also holds a private privacy (TCC) entitlement covering unknown services.

**Starts.** No launchd job of its own: another program or the system starts it.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 4, among them private user data (1). They show what it may do, not what it does.

<details><summary>All 4 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `application-identifier`
- `com.apple.application-identifier`
- `com.apple.spotlight.photos.entitledattributes`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [mediaanalysisd and mediaanalysisd-access consume a lot of CPU time](https://web.archive.org/web/20261116222456/https://discussions.apple.com/thread/255858610) (Apple Community, archived copy): A user report of high CPU time naming this process, seen only in search results; the page did not load.

## What is missing

How to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about mediaanalysisd-access](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mediaanalysisd-access%3A%20&process=mediaanalysisd-access) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mediaanalysisd-access%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
