---
name: "csnameddatad"
summary: "Probably the background service behind CSNamedData, a CoreServices store that shares small pieces of data under named keys between processes."
summary_basis: inferred
path: "/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/CarbonCore.framework/Versions/A/XPCServices/csnameddatad.xpc/Contents/MacOS/csnameddatad"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# csnameddatad

Probably the background service behind CSNamedData, a CoreServices store that shares small pieces of data under named keys between processes.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about csnameddatad](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22csnameddatad%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=csnameddatad%3A%20&process=csnameddatad) |

## What it does

Apple's man page for the csnameddata command, which can also list keys and values and show usage statistics, does not name this process. The link is inferred from its signing identifier, com.apple.carboncore.csnameddata, and its place as an XPC service inside CarbonCore.

**History.** The csnameddata command first appeared in macOS 11.1, according to its man page; no source found dates the process itself.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.carboncore.csnameddata"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/CarbonCore.framework/Versions/A/XPCServices/csnameddatad.xpc/Contents/MacOS/csnameddatad`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** none.

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [csnameddata(8) man page](https://keith.github.io/xcode-man-pages/csnameddata.8.html) (keith.github.io, 2020-08-01): Copy of Apple's man page for the csnameddata command, which shows, sets and flushes CSNamedData data.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss csnameddatad

Seen it use too much CPU, or know what is missing here? [Open an issue about csnameddatad](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=csnameddatad%3A%20&process=csnameddatad) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22csnameddatad%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/csnameddatad.md)
