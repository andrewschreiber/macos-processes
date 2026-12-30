---
name: "swiftuitraced"
summary: "Collects and writes tracepoints from SwiftUI, Apple's user interface framework, during trace recordings that app developers use to study performance."
summary_basis: documented
path: "/usr/libexec/swiftuitraced"
kind: daemon
launchd_labels: ["com.apple.swiftuitracingsupport.xpc"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# swiftuitraced

Collects and writes tracepoints from SwiftUI, Apple's user interface framework, during trace recordings that app developers use to study performance.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Instruments (SwiftUI template and SwiftUI instrument), Xcode (Product \> Profile), xctrace command-line recordings |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about swiftuitraced](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22swiftuitraced%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=swiftuitraced%3A%20&process=swiftuitraced) |

## What it does

It takes no arguments, users should not launch it manually, and launchd runs it as root with the Mach service com.apple.swiftuitracingsupport.xpc. A developer's logs from iPad and iOS recordings tie it to the SwiftUI instrument in Apple's Instruments app.

**History.** The man page is dated March 19, 2025. Apple introduced the next-generation SwiftUI instrument with Instruments 26 at WWDC 2025. No source found says which macOS version first included this daemon.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.swiftuitracingsupport.xpc"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/swiftuitraced`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- SwiftUI recordings in Instruments can come out empty, as one developer saw on iPadOS 26.5.2 and the iOS 27 beta when logs showed the daemon never launched. ([reported](https://developer.apple.com/forums/thread/812557))

## Why it gets busy

- A trace that records SwiftUI activity is running. (documented)

**Normal or not?** The man page says it initializes only during tracing, so seeing it during a SwiftUI recording fits, but seeing it when nobody is recording does not.

## What you can do

- If a SwiftUI trace comes out empty, stop the recording in Instruments before quitting the profiled app; an Apple engineer describes a known issue where quitting first loses the data. **Risk:** No known risk, but another developer in the thread still got empty traces. ([reported](https://developer.apple.com/forums/thread/812557))
- If the SwiftUI instrument fails on iOS earlier than 26, replace it with the legacy View Body and View Properties instruments using Add Instrument. **Risk:** No known risk. The newer instrument requires iOS 26 or later. ([reported](https://developer.apple.com/forums/thread/806128))

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.
- **Mach services:** `com.apple.swiftuitracingsupport.xpc`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.sandbox.profile:embedded`, `com.apple.runningboard.swiftuitracingsupport`, `com.apple.security.exception.mach-lookup-global-name`, `com.apple.security.ts.tmpdir`

</details>

## launchd jobs

- `com.apple.swiftuitracingsupport.xpc` (daemon), session: System: `/System/Library/LaunchDaemons/com.apple.swiftuitraced.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [SwiftUI Instruments Template doesn't work](https://developer.apple.com/forums/thread/812557) (Apple Developer Forums, 2026): Log lines and crash message for empty SwiftUI traces when the daemon does not launch, plus an Apple engineer's reply.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss swiftuitraced

Seen it use too much CPU, or know what is missing here? [Open an issue about swiftuitraced](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=swiftuitraced%3A%20&process=swiftuitraced) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22swiftuitraced%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/swiftuitraced.md)
