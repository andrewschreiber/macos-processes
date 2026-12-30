---
name: "com.apple.DictionaryServiceHelper"
summary: "Probably a background helper for Dictionary Services, the macOS framework apps use to look up definitions. Apple does not document its job."
summary_basis: inferred
path: "/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/DictionaryServices.framework/Versions/A/XPCServices/com.apple.DictionaryServiceHelper.xpc/Contents/MacOS/com.apple.DictionaryServiceHelper"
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

# com.apple.DictionaryServiceHelper

Probably a background helper for Dictionary Services, the macOS framework apps use to look up definitions. Apple does not document its job.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/com.apple.dictionaryservicehelper)

## Is com.apple.DictionaryServiceHelper a virus?

The genuine com.apple.DictionaryServiceHelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.DictionaryServiceHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/DictionaryServices.framework/Versions/A/XPCServices/com.apple.DictionaryServiceHelper.xpc/Contents/MacOS/com.apple.DictionaryServiceHelper`.

## What does com.apple.DictionaryServiceHelper do?

This XPC service sits inside the DictionaryServices framework, part of CoreServices; Apple's guide says the framework searches active dictionaries and can show results in a Dictionary window, but does not mention the helper. It links the SystemConfiguration framework and has no entitlements, but neither fact shows what it does.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Dictionary Services (word definitions).

**History.** A user's diagnostic report from November 2016 shows it at the same path on macOS 10.12.1; when it first appeared is not known.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** none.

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about com.apple.DictionaryServiceHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.DictionaryServiceHelper%3A%20&process=com.apple.DictionaryServiceHelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.DictionaryServiceHelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
