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

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | FaceTime ringtones |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about com.apple.tonelibraryd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.tonelibraryd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.tonelibraryd%3A%20&process=com.apple.tonelibraryd) |

## What it does

It is an XPC service inside Apple's private ToneLibrary framework, so it has no launchd job of its own. It runs in the app sandbox. A 2019 blog post describes a FaceTime ringtone setting stored in this service's container, which ties it to ringtones. That post is about an older macOS, and no source found confirms the same behavior in macOS 27.

**History.** It was already present in macOS Sierra. A June 2017 heise guide to Sierra's system processes lists it and says its function was not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.tonelibraryd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ToneLibrary.framework/Versions/A/XPCServices/com.apple.tonelibraryd.xpc/Contents/MacOS/com.apple.tonelibraryd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Choosing or looking up ringtones, for example in FaceTime settings, would probably fail or use a default. No source confirms this. (inferred)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.security.app-sandbox`

</details>

## Files

- `~/Library/Containers/com.apple.tonelibraryd/`: Sandbox container. A 2019 post says its Preferences folder holds com.apple.ToneLibrary.plist with the FaceTime ringtone choice. Not confirmed on macOS 27. ([source](https://apas.gr/2019/03/silent-facetime-ringtones-on-macos/))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss com.apple.tonelibraryd

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.tonelibraryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.tonelibraryd%3A%20&process=com.apple.tonelibraryd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.tonelibraryd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.tonelibraryd.md)
