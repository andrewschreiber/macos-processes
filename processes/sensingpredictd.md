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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about sensingpredictd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sensingpredictd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sensingpredictd%3A%20&process=sensingpredictd) |

## What it does

This launchd agent runs as the logged-in user, offers the Mach service com.apple.SensingPredict, and links Apple's AudioAccessoryServices and MobileBluetooth frameworks. Its main code is probably in the SensingPredictDaemon framework; two web searches found no page that names it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.sensingpredictd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/sensingpredictd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.SensingPredict`.

## launchd jobs

- `com.apple.sensingpredictd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.sensingpredictd.plist`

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

## Discuss sensingpredictd

Seen it use too much CPU, or know what is missing here? [Open an issue about sensingpredictd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sensingpredictd%3A%20&process=sensingpredictd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sensingpredictd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sensingpredictd.md)
