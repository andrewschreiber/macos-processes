---
name: "ViewBridgeAuxiliary"
summary: "Probably a helper for ViewBridge, Apple's private framework for showing one process's views inside another app's window."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/ViewBridge.framework/Versions/A/XPCServices/ViewBridgeAuxiliary.xpc/Contents/MacOS/ViewBridgeAuxiliary"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ViewBridgeAuxiliary

Probably a helper for ViewBridge, Apple's private framework for showing one process's views inside another app's window.

macOS 13 to 27 · Macs and VMs · XPC service, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/viewbridgeauxiliary)

## Normal or not?

An event tap alert for this process is not proof of a keylogger: ReiKey users reported repeated alerts, and Binalyze AIR filters it out as a common system process. Check that the path is inside /System/Library/PrivateFrameworks/ViewBridge.framework and that Apple signed the file.

## What you can do

- If ReiKey keeps alerting on this process, turn on its preference to ignore Apple signed processes, added in version 1.1.0 after this report. **Risk:** Silences ReiKey for event taps from every Apple signed process. ([github.com](https://github.com/objective-see/ReiKey/issues/5), reported)

## Is ViewBridgeAuxiliary a virus?

The genuine ViewBridgeAuxiliary is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ViewBridgeAuxiliary"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ViewBridge.framework/Versions/A/XPCServices/ViewBridgeAuxiliary.xpc/Contents/MacOS/ViewBridgeAuxiliary`.

## What does ViewBridgeAuxiliary do?

A 2016 reverse engineering article says an extension can vend its view through ViewBridge into a host app, but no Apple description of this XPC service was found, so its exact share of that work is not known. Security tools have seen it register event taps, hooks that can observe input events.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** App extensions that show their interface inside another app.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |
| Memory, login screen | 2.6 to 2.7 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control.
- **Entitlements:** 1, among them private user data (1). They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Private user data**

- `com.apple.private.tcc.allow`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Reikey keeps detecting "ViewBridgeAuxiliary"](https://github.com/objective-see/ReiKey/issues/5) (GitHub, 2019-01-02): Why an event tap monitor flagged this process and how its developer responded.

## What is missing

Why it gets busy, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about ViewBridgeAuxiliary](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ViewBridgeAuxiliary%3A%20&process=ViewBridgeAuxiliary) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ViewBridgeAuxiliary%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
