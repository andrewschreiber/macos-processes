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

macOS 13 to 27 · Macs and VMs · XPC service, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/csnameddatad)

## Is csnameddatad a virus?

The genuine csnameddatad is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.carboncore.csnameddata"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/CarbonCore.framework/Versions/A/XPCServices/csnameddatad.xpc/Contents/MacOS/csnameddatad`.

## What does csnameddatad do?

Apple's man page for the csnameddata command, which can also list keys and values and show usage statistics, does not name this process. The link is inferred from its signing identifier, com.apple.carboncore.csnameddata, and its place as an XPC service inside CarbonCore.

**Starts.** No launchd job of its own: another program or the system starts it.

**History.** The csnameddata command first appeared in macOS 11.1, according to its man page; no source found dates the process itself.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** none.

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [csnameddata(8) man page](https://keith.github.io/xcode-man-pages/csnameddata.8.html) (keith.github.io, 2020-08-01): Copy of Apple's man page for the csnameddata command, which shows, sets and flushes CSNamedData data.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about csnameddatad](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=csnameddatad%3A%20&process=csnameddatad) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22csnameddatad%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
