---
name: "AirPlayUIAgent"
summary: "Probably shows AirPlay prompts and windows and helps set up AirPlay screen sharing for the logged-in user."
summary_basis: inferred
path: "/System/Library/CoreServices/AirPlayUIAgent.app/Contents/MacOS/AirPlayUIAgent"
kind: agent
launchd_labels: ["com.apple.AirPlayUIAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AirPlayUIAgent

Probably shows AirPlay prompts and windows and helps set up AirPlay screen sharing for the logged-in user.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/airplayuiagent)

## Normal or not?

It is normal to see it when AirPlay is not in use, because its launchd job starts at load and is kept alive. The Apple copy is in /System/Library/CoreServices/AirPlayUIAgent.app and has the signing identifier com.apple.AirPlayUIAgent.

## Is AirPlayUIAgent a virus?

The genuine AirPlayUIAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.AirPlayUIAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/AirPlayUIAgent.app/Contents/MacOS/AirPlayUIAgent`.

## Can I disable AirPlayUIAgent?

- AirPlay prompts and screen mirroring from this Mac would probably fail. (inferred)

**Supported way to turn it off.** System Settings \> General \> AirDrop & Continuity \> AirPlay Receiver only stops other devices from streaming to this Mac. No source found says it stops this process or turns off AirPlay from the Mac.

## What does AirPlayUIAgent do?

It offers services to other processes, including one named for AirPlay and one for a CoreMedia virtual display. It is sandboxed, with listed exceptions, and its entitlements include private ScreenCaptureKit ones whose names point to capture without the usual prompt or screen indicator, which would fit screen mirroring; Apple has no man page for it.

**Starts.** Kept running by launchd.

**Connected with.** AirPlay, Screen Mirroring.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: screen recording.
- **Entitlements:** 14, among them private user data (1), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.AirPlayAgent.xpc`, `com.apple.AirPlayUIAgent.xpc`, `com.apple.coremedia.shaphelper.xpc`, `com.apple.coremedia.virtualdisplaycg`.

<details><summary>All 14 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Credentials and keys**

- `keychain-access-groups`

**Other**

- `com.apple.avfoundation.allow-system-wide-context`
- `com.apple.avfoundation.allows-set-output-device`
- `com.apple.private.SkyLight.contentstream`
- `com.apple.private.SkyLight.screencapturedirect`
- `com.apple.private.screencapturekit.noprompt`
- `com.apple.private.screencapturekit.suppress-screen-indicator`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.selectivesharing.session_system`
- `com.apple.selectivesharing.system`
- `com.apple.telephonyutilities.callservicesd`

</details>

## Management profile keys

- `allowAirPlayIncomingRequests (com.apple.applicationaccess)`: If false, disables incoming AirPlay requests. From macOS 12.3, not allowed with User Enrollment. Apple's text does not name this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.AirPlayUIAgent` (agent): `/System/Library/LaunchAgents/com.apple.AirPlayUIAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, fixes specific to this process, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about AirPlayUIAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AirPlayUIAgent%3A%20&process=AirPlayUIAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AirPlayUIAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
