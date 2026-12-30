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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Kept running by launchd |
| Connected with | AirPlay, Screen Mirroring |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about AirPlayUIAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AirPlayUIAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AirPlayUIAgent%3A%20&process=AirPlayUIAgent) |

## What it does

It offers services to other processes, including one named for AirPlay and one for a CoreMedia virtual display. It is sandboxed, with listed exceptions, and its entitlements include private ScreenCaptureKit ones whose names point to capture without the usual prompt or screen indicator, which would fit screen mirroring; Apple has no man page for it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AirPlayUIAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/AirPlayUIAgent.app/Contents/MacOS/AirPlayUIAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- AirPlay prompts and screen mirroring from this Mac would probably fail. (inferred)

**Supported way to turn it off.** System Settings \> General \> AirDrop & Continuity \> AirPlay Receiver only stops other devices from streaming to this Mac. No source found says it stops this process or turns off AirPlay from the Mac.

## Why it gets busy

**Normal or not?** It is normal to see it when AirPlay is not in use, because its launchd job starts at load and is kept alive. The Apple copy is in /System/Library/CoreServices/AirPlayUIAgent.app and has the signing identifier com.apple.AirPlayUIAgent.

## What it can reach

- **Privacy:** Apple lets it use without asking you: screen recording.
- **Entitlements:** 14, among them private user data (1), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.AirPlayAgent.xpc`, `com.apple.AirPlayUIAgent.xpc`, `com.apple.coremedia.shaphelper.xpc`, `com.apple.coremedia.virtualdisplaycg`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `keychain-access-groups`

**Other:** `com.apple.avfoundation.allow-system-wide-context`, `com.apple.avfoundation.allows-set-output-device`, `com.apple.private.SkyLight.contentstream`, `com.apple.private.SkyLight.screencapturedirect`, `com.apple.private.screencapturekit.noprompt`, `com.apple.private.screencapturekit.suppress-screen-indicator`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.selectivesharing.session_system`, `com.apple.selectivesharing.system`, `com.apple.telephonyutilities.callservicesd`

</details>

## Management profile keys

- `allowAirPlayIncomingRequests (com.apple.applicationaccess)`: If false, disables incoming AirPlay requests. From macOS 12.3, not allowed with User Enrollment. Apple's text does not name this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.AirPlayUIAgent` (agent): `/System/Library/LaunchAgents/com.apple.AirPlayUIAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- Why it gets busy
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss AirPlayUIAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about AirPlayUIAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AirPlayUIAgent%3A%20&process=AirPlayUIAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AirPlayUIAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/airplayuiagent.md)
