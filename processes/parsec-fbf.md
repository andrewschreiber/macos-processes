---
name: "parsec-fbf"
summary: "Background helper that periodically flushes and uploads Siri Search analytics data to Apple, running as the logged-in user."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CoreParsec.framework/parsec-fbf"
kind: agent
launchd_labels: ["com.apple.parsec-fbf"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# parsec-fbf

Background helper that periodically flushes and uploads Siri Search analytics data to Apple, running as the logged-in user.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/parsec-fbf)

## Why it gets busy

- A periodic flush and upload of analytics data. ([unix.com](https://www.unix.com/man-page/mojave/8/parsec-fbf), documented)
- On macOS 10.15.2, its background task com.apple.parsec-fbf.flush was reported to keep some Macs from idle sleep. ([insanelymac.com](https://www.insanelymac.com/forum/topic/342000-parsec-fbf-agent-prevents-idle-sleep-automatic-on-macos-catalina-10152/), reported)

## What you can do

- If the Mac does not sleep when idle, run pmset -g assertions in Terminal and look for com.apple.parsec-fbf.flush. **Risk:** None; it only shows what keeps the Mac awake. ([insanelymac.com](https://www.insanelymac.com/forum/topic/342000-parsec-fbf-agent-prevents-idle-sleep-automatic-on-macos-catalina-10152/), reported)

## Is parsec-fbf a virus?

The genuine parsec-fbf is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.parsec-fbf"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreParsec.framework/parsec-fbf`.

## Can I disable parsec-fbf?

- Siri Search analytics data would probably not be uploaded. (inferred)

## What does parsec-fbf do?

Part of Apple's private CoreParsec framework, not the Parsec remote desktop app, it is a launchd user agent offering the Mach service com.apple.feedbacklogger. Its man page says it has no configuration options and that users should not run it manually.

**Starts.** On demand.

**Connected with.** Siri Search.

**History.** The man page is dated February 25, 2018; a macOS Mojave (10.14) copy is online. In January 2020, a forum user reported that its flush task blocked idle sleep on macOS 10.15.2.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 3 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 13, among them protected system storage (1), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.feedbacklogger`, `com.apple.parsec-fbf`.
- **Network:** The man page says it uploads Siri Search analytics data but does not name the servers.

<details><summary>All 13 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.storage.coreparsec_uploadables`

**Credentials and keys**

- `keychain-access-groups`

**Other**

- `abs-client`
- `application-identifier`
- `com.apple.application-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.intents.extension.discovery`
- `com.apple.private.feedbacklogger`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.temporary-exception.shared-preference.read-only`
- `fairplay-client`

</details>

## launchd jobs

- `com.apple.parsec-fbf` (agent): `/System/Library/LaunchAgents/com.apple.parsec-fbf.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [parsec-fbf agent prevents Idle Sleep (automatic) on macOS Catalina 10.15.2](https://www.insanelymac.com/forum/topic/342000-parsec-fbf-agent-prevents-idle-sleep-automatic-on-macos-catalina-10152/) (InsanelyMac, 2020-01-03): Shows how to spot the flush task blocking idle sleep. Hackintosh forum; its workaround disables the agent.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about parsec-fbf](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=parsec-fbf%3A%20&process=parsec-fbf) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22parsec-fbf%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
