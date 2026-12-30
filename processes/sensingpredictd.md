---
name: "sensingpredictd"
summary: "Probably makes predictions from sensor data involving Bluetooth audio accessories. Apple does not document it, and its exact job is unknown."
summary_basis: inferred
path: "/usr/libexec/sensingpredictd"
kind: agent
launchd_labels: ["com.apple.sensingpredictd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# sensingpredictd

Probably makes predictions from sensor data involving Bluetooth audio accessories. Apple does not document it, and its exact job is unknown.

macOS 26, 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/sensingpredictd)

## Is sensingpredictd a virus?

The genuine sensingpredictd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.sensingpredictd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/sensingpredictd`.

## What does sensingpredictd do?

This launchd agent runs as the logged-in user, offers the Mach service com.apple.SensingPredict, and links Apple's AudioAccessoryServices and MobileBluetooth frameworks. Its main code is probably in the SensingPredictDaemon framework; two web searches found no page that names it.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.SensingPredict`.

## launchd jobs

- `com.apple.sensingpredictd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.sensingpredictd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about sensingpredictd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sensingpredictd%3A%20&process=sensingpredictd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sensingpredictd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
