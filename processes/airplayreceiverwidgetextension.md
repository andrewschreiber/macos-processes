---
name: "AirPlayReceiverWidgetExtension"
summary: "Probably draws the widget or Live Activity for Apple's AirPlay Receiver app, which shows content streamed to this Mac."
summary_basis: inferred
path: "/System/Library/CoreServices/AirPlay Receiver.app/Contents/PlugIns/AirPlayReceiverWidgetExtension.appex/Contents/MacOS/AirPlayReceiverWidgetExtension"
kind: app extension
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AirPlayReceiverWidgetExtension

Probably draws the widget or Live Activity for Apple's AirPlay Receiver app, which shows content streamed to this Mac.

macOS 27 · Seen in a VM, not yet on a Mac · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/airplayreceiverwidgetextension)

## Is AirPlayReceiverWidgetExtension a virus?

The genuine AirPlayReceiverWidgetExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.airplay.receiver.AirPlayReceiverWidget"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/AirPlay Receiver.app/Contents/PlugIns/AirPlayReceiverWidgetExtension.appex/Contents/MacOS/AirPlayReceiverWidgetExtension`.

## Can I disable AirPlayReceiverWidgetExtension?

**Supported way to turn it off.** System Settings \> General \> AirDrop & Continuity \> AirPlay Receiver turns off AirPlay streaming to this Mac. No source confirms that it also stops this extension.

## What does AirPlayReceiverWidgetExtension do?

This sandboxed app extension inside AirPlay Receiver.app, not a launchd job, links WidgetKit, ActivityKit, SwiftUI and AppIntents, which fits a small status view with controls, but no source found describes what it shows. Its only listed entitlement is the App Sandbox, and the parent app can show content in a window or full screen.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** AirPlay Receiver.

**History.** The parent app was reported in the macOS 27.3 beta in November 2026 and, by Consomac, in the December release candidate, but not accessible to users. Neither report mentions this extension.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 27)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.security.app-sandbox`

</details>

## Management profile keys

- `allowAirPlayIncomingRequests`: In the com.apple.applicationaccess payload, false disables incoming AirPlay requests (macOS 12.3 and later). Apple does not mention this extension. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Une application AirPlay dédiée en préparation sur macOS 27.3](https://consomac.fr/news-25089-une-application-airplay-dediee-en-preparation-sur-macos-27.3.html) (consomac.fr, 2026-11-13): In French. Covers the parent app, hidden and unfinished in the beta. A December 8 update says the 27.3 RC includes it.
2. [Apple Is Building a New AirPlay Receiver App for Mac](https://www.iphoneincanada.ca/2026/11/12/apple-airplay-receiver-app-macos-27-3/) (iphoneincanada.ca, 2026-11-12): Describes the parent app's window, Dock icon and About box from a video clip.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about AirPlayReceiverWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AirPlayReceiverWidgetExtension%3A%20&process=AirPlayReceiverWidgetExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AirPlayReceiverWidgetExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
