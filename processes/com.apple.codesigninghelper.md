---
name: "com.apple.CodeSigningHelper"
summary: "Security framework helper that returns a process's code location and, on request, its Info.plist, for code signing checks."
summary_basis: documented
path: "/System/Library/Frameworks/Security.framework/Versions/A/XPCServices/com.apple.CodeSigningHelper.xpc/Contents/MacOS/com.apple.CodeSigningHelper"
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

# com.apple.CodeSigningHelper

Security framework helper that returns a process's code location and, on request, its Info.plist, for code signing checks.

| | |
|---|---|
| Kind | XPC service |
| Runs as | root |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.CodeSigningHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.CodeSigningHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.CodeSigningHelper%3A%20&process=com.apple.CodeSigningHelper) |

## What it does

Apple's published source shows an XPC service with one command, fetchData, which takes a process ID, an optional audit token and an optional Info.plist hash. It replies with the bundle URL, adds the Info.plist if a hash was sent, and enters its own named sandbox before accepting requests.

**History.** Already in the Security source published for OS X 10.9.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.CodeSigningHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Security.framework/Versions/A/XPCServices/com.apple.CodeSigningHelper.xpc/Contents/MacOS/com.apple.CodeSigningHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.13 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 1.5 to 1.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Dependent code signing lookups fail with errSecCSNoSuchCode when no bundle URL comes back. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/OSX/libsecurity_codesigning/lib/piddiskrep.cpp))

## Why it gets busy

- A program asks the Security framework for the Info.plist or path of a running process by process ID (dynamic code). ([documented](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/OSX/libsecurity_codesigning/lib/piddiskrep.cpp))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 1, among them private user data (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [CodeSigningHelper/main.cpp](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/OSX/libsecurity_codesigning/CodeSigningHelper/main.cpp) (Apple open source on GitHub): The helper's complete source: requests, checks and returned data.
2. [com.apple.CodeSigningHelper.sb](https://github.com/st3fan/osx-10.9/blob/master/Security-55471/libsecurity_codesigning/CodeSigningHelper/com.apple.CodeSigningHelper.sb) (GitHub mirror of OS X 10.9 source): The OS X 10.9 sandbox profile: denies by default, then allows file reads.
3. [libsecurity\_codesigning/lib/piddiskrep.cpp](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/OSX/libsecurity_codesigning/lib/piddiskrep.cpp) (Apple open source on GitHub): The calling side: when the framework contacts the helper and what happens without an answer.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss com.apple.CodeSigningHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.CodeSigningHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.CodeSigningHelper%3A%20&process=com.apple.CodeSigningHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.CodeSigningHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.codesigninghelper.md)
