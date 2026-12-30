---
name: "GameControllerConfigService"
summary: "Reads game controller configuration files for gamecontrollerd, the system's game controller daemon, and manages background updates of that data."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/GameControllerFoundation.framework/Versions/A/XPCServices/GameControllerConfigService.xpc/Contents/MacOS/GameControllerConfigService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# GameControllerConfigService

Reads game controller configuration files for gamecontrollerd, the system's game controller daemon, and manages background updates of that data.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_gamecontrollerd |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Game controllers |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about GameControllerConfigService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22GameControllerConfigService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=GameControllerConfigService%3A%20&process=GameControllerConfigService) |

## What it does

This XPC service in Apple's private GameControllerFoundation framework has no configuration options and should not be run manually, per Apple's man page. It links the MobileAsset framework and has asset access entitlements, which suggests that updates arrive through Apple's MobileAsset system.

**History.** Introduced in macOS 13.0 (Ventura), per Apple's man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.gamecontroller.ConfigService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/GameControllerFoundation.framework/Versions/A/XPCServices/GameControllerConfigService.xpc/Contents/MacOS/GameControllerConfigService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- gamecontrollerd probably could not get certain controller configuration files parsed, and configuration data would probably stop updating. (inferred)

## Why it gets busy

- A background update of controller configuration data. (documented)
- gamecontrollerd needs a configuration file parsed. (documented)

## What it can reach

- **Entitlements:** 6. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.sandbox.profile:embedded`, `com.apple.security.ts.asset-access`, `platform-application`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss GameControllerConfigService

Seen it use too much CPU, or know what is missing here? [Open an issue about GameControllerConfigService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=GameControllerConfigService%3A%20&process=GameControllerConfigService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22GameControllerConfigService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/gamecontrollerconfigservice.md)
