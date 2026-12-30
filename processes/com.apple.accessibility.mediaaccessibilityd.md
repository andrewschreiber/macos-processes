---
name: "com.apple.accessibility.mediaaccessibilityd"
summary: "Handles access to media accessibility preferences, such as caption style, for apps and web pages, per a 2017 WebKit bug report."
summary_basis: reported
path: "/System/Library/Frameworks/MediaAccessibility.framework/Versions/A/XPCServices/com.apple.accessibility.mediaaccessibilityd.xpc/Contents/MacOS/com.apple.accessibility.mediaaccessibilityd"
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

# com.apple.accessibility.mediaaccessibilityd

Handles access to media accessibility preferences, such as caption style, for apps and web pages, per a 2017 WebKit bug report.

macOS 13 to 27 · Macs and VMs · XPC service, runs as \_softwareupdate or logged-in user

[Web page with charts](https://usesour.com/docs/macos/com.apple.accessibility.mediaaccessibilityd)

## Is com.apple.accessibility.mediaaccessibilityd a virus?

The genuine com.apple.accessibility.mediaaccessibilityd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessibility.mediaaccessibilityd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/MediaAccessibility.framework/Versions/A/XPCServices/com.apple.accessibility.mediaaccessibilityd.xpc/Contents/MacOS/com.apple.accessibility.mediaaccessibilityd`.

## Can I disable com.apple.accessibility.mediaaccessibilityd?

- Apps and web video probably could not read your caption style and other media accessibility preferences. ([bugs.webkit.org](https://bugs.webkit.org/show_bug.cgi?id=179747), inferred)

## What does com.apple.accessibility.mediaaccessibilityd do?

Its program is an XPC bundle inside Apple's MediaAccessibility framework, which covers videos, songs and images, but a 2021 WebKit bug report says the service is not an XPC service. A WebKit engineer wrote in 2017 that all preference access for media accessibility goes through it; Apple's public framework page does not mention the process.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Caption appearance in Accessibility settings, Video playback in Safari and other WebKit apps.

**History.** A November 2017 WebKit bug report already describes it, and in February 2020 WebKit engineers discussed its entry in the macOS sandbox rules for web content.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.7 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.springboard.opensensitiveurl`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [The media accessibility service is not an XPC service](https://bugs.webkit.org/show_bug.cgi?id=223699) (WebKit Bugzilla, 2021-03-24): Reports that WebKit's sandbox rules listed it under the wrong type.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about com.apple.accessibility.mediaaccessibilityd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.accessibility.mediaaccessibilityd%3A%20&process=com.apple.accessibility.mediaaccessibilityd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.accessibility.mediaaccessibilityd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
