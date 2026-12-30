---
name: "com.apple.tonelibraryd"
summary: "Probably manages ringtone and alert tone choices for apps such as FaceTime. Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/ToneLibrary.framework/Versions/A/XPCServices/com.apple.tonelibraryd.xpc/Contents/MacOS/com.apple.tonelibraryd"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.tonelibraryd

Probably manages ringtone and alert tone choices for apps such as FaceTime. Apple does not document it.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/com.apple.tonelibraryd)

## Is com.apple.tonelibraryd a virus?

The genuine com.apple.tonelibraryd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.tonelibraryd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ToneLibrary.framework/Versions/A/XPCServices/com.apple.tonelibraryd.xpc/Contents/MacOS/com.apple.tonelibraryd`.

## Can I disable com.apple.tonelibraryd?

- Choosing or looking up ringtones, for example in FaceTime settings, would probably fail or use a default. No source confirms this. (inferred)

## What does com.apple.tonelibraryd do?

It is an XPC service inside Apple's private ToneLibrary framework, so it has no launchd job of its own. It runs in the app sandbox. A 2019 blog post describes a FaceTime ringtone setting stored in this service's container, which ties it to ringtones. That post is about an older macOS, and no source found confirms the same behavior in macOS 27.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** FaceTime ringtones.

**History.** It was already present in macOS Sierra. A June 2017 heise guide to Sierra's system processes lists it and says its function was not known.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.security.app-sandbox`

</details>

## Files

- `~/Library/Containers/com.apple.tonelibraryd/`: Sandbox container. A 2019 post says its Preferences folder holds com.apple.ToneLibrary.plist with the FaceTime ringtone choice. Not confirmed on macOS 27. ([source](https://apas.gr/2019/03/silent-facetime-ringtones-on-macos/))

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about com.apple.tonelibraryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.tonelibraryd%3A%20&process=com.apple.tonelibraryd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.tonelibraryd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
