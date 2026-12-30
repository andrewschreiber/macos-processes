---
name: "nsattributedstringagent"
summary: "Converts HTML into styled text (attributed strings) for other apps and system features, outside the requesting process."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/UIFoundation.framework/Versions/A/XPCServices/nsattributedstringagent.xpc/Contents/MacOS/nsattributedstringagent"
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

# nsattributedstringagent

Converts HTML into styled text (attributed strings) for other apps and system features, outside the requesting process.

macOS 13 to 27 · Macs and VMs · XPC service, runs as \_softwareupdate or logged-in user

[Web page with charts](https://usesour.com/docs/macos/nsattributedstringagent)

## Why it gets busy

- An app converts HTML repeatedly. MeetingBar 4.11.6 was logged causing a burst every 180 seconds. ([github.com](https://github.com/leits/MeetingBar/issues/984), reported)
- HTML has remote images from an unresponsive host. The import can wait for a 60 second network timeout while the calling app hangs. ([github.com](https://github.com/p0deje/Maccy/pull/1644), reported)
- Opening the Software Update pane, or background update checks. One user of an older Mac with root patches saw repeated crashes each time. ([github.com](https://github.com/bridgepatcher/BridgePatcher/issues/1167), reported)

## What you can do

- If MeetingBar is the caller, update to 5.0.0 RC3 or later, which replaces the HTML conversion that leaked Mach ports. **Risk:** RC3 is a pre-release, so prefer the final 5.0.0. Related icon cache growth may continue. ([github.com](https://github.com/leits/MeetingBar/pull/953), reported)
- If you must stay on MeetingBar 4.11.6, quit it to stop the conversions. **Risk:** No meetings or reminders while MeetingBar is closed. ([github.com](https://github.com/leits/MeetingBar/issues/984), reported)

## Is nsattributedstringagent a virus?

The genuine nsattributedstringagent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.textkit.nsattributedstringagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/UIFoundation.framework/Versions/A/XPCServices/nsattributedstringagent.xpc/Contents/MacOS/nsattributedstringagent`.

## Can I disable nsattributedstringagent?

- The Software Update pane can hang, as reported on a root-patched Mac with macOS 15.8.4 where the helper kept crashing. ([github.com](https://github.com/bridgepatcher/BridgePatcher/issues/1167), reported)
- Apps waiting for its reply can freeze, as Maccy's history window did when its main thread waited. ([github.com](https://github.com/p0deje/Maccy/pull/1644), reported)

## What does nsattributedstringagent do?

It is an XPC service inside Apple's private UIFoundation framework, and its signing identifier places it under TextKit. Apple says WebKit handles the conversion and that the loadFromHTML methods parse HTML out of process for security and stability, but its page does not name this helper.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Apps that show or import HTML as styled text, Software Update pane in System Settings, MeetingBar meeting notes, Maccy clipboard history, Spotlight indexing of eM Client content.

**History.** A WebKit engineer named it in September 2022 in a bug about test crashes on macOS Big Sur.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 24 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.66 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 8, among them kernel and hardware (1). They show what it may do, not what it does.
- **Network:** HTML imports can load remote content, such as images, from hosts named in the HTML. A Maccy contributor reported 60-second waits for an unresponsive image host.

<details><summary>All 8 entitlements</summary>

**Kernel and hardware**

- `com.apple.security.exception.iokit-user-client-class`

**Other**

- `com.apple.private.sandbox.profile:embedded`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.managed-preference.read-only`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.ts.power-assertions`
- `com.apple.security.ts.webkit-client`
- `platform-application`

</details>

## Files

- `/System/Library/Sandbox/Profiles/nsattributedstringagent.sb`: System sandbox profile that limits what the process can open. ([source](https://github.com/bridgepatcher/BridgePatcher/issues/1167))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [\[Bug\]: Software Update pane hangs: nsattributedstringagent crashes in GLRendererFloat with root patches (Haswell + Kepler)](https://github.com/bridgepatcher/BridgePatcher/issues/1167) (GitHub (BridgePatcher), 2026-12-20): Crash analysis for unsupported Macs with root patches. Its remedy modifies system files.
2. [Fix history window hanging on HTML with unreachable images](https://github.com/p0deje/Maccy/pull/1644) (GitHub (Maccy), 2026-11-18): Explains how unreachable images in HTML freeze a waiting app, with a stack sample.
3. [Bug: MeetingBar leaks system icon rendition caches until com.apple.iconservices.store fills the disk](https://github.com/leits/MeetingBar/issues/984) (GitHub (MeetingBar), 2026-09-30): Links repeated conversions to an icon cache of about 190 GB, a cause the maintainer did not confirm.
4. [emClient 11 on MacOS 27.0.1 causes a crash in the process: nsattributedstringagent](https://forum.emclient.com/t/emclient-11-on-macos-27-0-1-causes-a-crash-in-the-process-nsattributedstringagent/119403) (eM Client forum, 2026-10-11): Crash at app start and after wake on macOS 27.0.1. A reply points to Spotlight indexing.
5. [Strip HTML notes without leaking mach ports](https://github.com/leits/MeetingBar/pull/953) (GitHub (MeetingBar), 2026-07-14): Measures a Mach port leak per HTML conversion and shows the app's workaround.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about nsattributedstringagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=nsattributedstringagent%3A%20&process=nsattributedstringagent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22nsattributedstringagent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
