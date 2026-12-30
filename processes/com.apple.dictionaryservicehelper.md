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

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Dictionary Services (word definitions) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about com.apple.DictionaryServiceHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.DictionaryServiceHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.DictionaryServiceHelper%3A%20&process=com.apple.DictionaryServiceHelper) |

## What it does

This XPC service sits inside the DictionaryServices framework, part of CoreServices; Apple's guide says the framework searches active dictionaries and can show results in a Dictionary window, but does not mention the helper. It links the SystemConfiguration framework and has no entitlements, but neither fact shows what it does.

**History.** A user's diagnostic report from November 2016 shows it at the same path on macOS 10.12.1; when it first appeared is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.DictionaryServiceHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/DictionaryServices.framework/Versions/A/XPCServices/com.apple.DictionaryServiceHelper.xpc/Contents/MacOS/com.apple.DictionaryServiceHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** none.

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

## Discuss com.apple.DictionaryServiceHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.DictionaryServiceHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.DictionaryServiceHelper%3A%20&process=com.apple.DictionaryServiceHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.DictionaryServiceHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.dictionaryservicehelper.md)
