---
name: "com.apple.audio.SandboxHelper"
summary: "Probably handles sandboxed apps, such as GarageBand, loading Audio Units not marked sandbox safe, and remembers the user's approval."
summary_basis: inferred
path: "/System/Library/Frameworks/AudioToolbox.framework/XPCServices/com.apple.audio.SandboxHelper.xpc/Contents/MacOS/com.apple.audio.SandboxHelper"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.audio.SandboxHelper

Probably handles sandboxed apps, such as GarageBand, loading Audio Units not marked sandbox safe, and remembers the user's approval.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_coreaudiod, logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Audio Unit plug-ins, GarageBand, Sandboxed audio apps that host plug-ins |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.audio.SandboxHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.audio.SandboxHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.audio.SandboxHelper%3A%20&process=com.apple.audio.SandboxHelper) |

## What it does

This XPC service in Apple's AudioToolbox framework holds a private entitlement named for managing sandboxes. Apple's technical note TN2247, which does not name this process, says the system shows a dialog when a sandboxed host with a special entitlement opens such a component, and disables that host's sandbox if the user agrees.

**History.** The preference domain with this name was in use on OS X Mavericks by October 2013. A January 2021 WebKit bug proposed denying web content processes access to the service, except by extension when media runs there.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.audio.SandboxHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/AudioToolbox.framework/XPCServices/com.apple.audio.SandboxHelper.xpc/Contents/MacOS/com.apple.audio.SandboxHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 34.1 MB in 13 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.36 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 4.9 to 5 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Sandboxed audio apps might be unable to ask for approval to load such Audio Units. (inferred)

## What you can do

- To undo a choice to lower an app's security settings for plug-ins, run in Terminal: defaults delete com.apple.audio.SandboxHelper **Risk:** Likely clears the choice for every app, so prompts can return. Reports are from 2013; a 2022 Monterey user reported no success with a GarageBand-only variant. ([reported](https://www.kvraudio.com/forum/viewtopic.php?p=5537749))

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.security.sandbox-manager`, `com.apple.security.cs.disable-library-validation`

</details>

## Files

- `~/Library/Preferences/com.apple.audio.SandboxHelper.plist`: Reported to hold the sandbox bypass choices. The file name is inferred from the preference domain. The source advises using the defaults command, not deleting the file, because macOS caches preferences. ([source](https://www.kvraudio.com/forum/viewtopic.php?p=5537749))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Audio Units: Restoring original GarageBand 10 security settings](https://developer.apple.com/forums/thread/715292) (Apple Developer Forums, 2022-09): Shows the dialog text and what a Monterey user tried to undo the choice. No fix was found.
2. [\[macOS\] Deny mach-lookup to the service 'com.apple.audio.SandboxHelper' in the WebContent process](https://bugs.webkit.org/show_bug.cgi?id=220978) (WebKit Bugzilla, 2021-01-26): Shows how WebKit limits web content access.
3. [\[macOS\] Create sandbox extension for audio service when Media in GPU process is not enabled](https://bugs.webkit.org/show_bug.cgi?id=219540) (WebKit Bugzilla, 2020-12-04): The earlier WebKit change, with developer discussion of the sandbox rule.
4. [Anyone making "Sandbox-Safe" Audio Units?](https://www.kvraudio.com/forum/viewtopic.php?p=5537749) (KVR Audio, 2013-10-25): Gives the reset command, which the poster says came from Apple.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to

## Discuss com.apple.audio.SandboxHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.audio.SandboxHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.audio.SandboxHelper%3A%20&process=com.apple.audio.SandboxHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.audio.SandboxHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.audio.sandboxhelper.md)
