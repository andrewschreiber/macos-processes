---
name: "com.apple.dock.external.extra.arm64"
summary: "Loads Dock tile plug-ins from third-party apps, which customize an app's Dock icon and menu even when it is closed."
summary_basis: reported
path: "/System/Library/CoreServices/Dock.app/Contents/XPCServices/com.apple.dock.external.extra.arm64.xpc/Contents/MacOS/com.apple.dock.external.extra.arm64"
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

# com.apple.dock.external.extra.arm64

Loads Dock tile plug-ins from third-party apps, which customize an app's Dock icon and menu even when it is closed.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Dock, Custom Dock icons and badges of third-party apps, Dock menus of apps that are not open, Login Items & Extensions \> Dock Tiles |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about com.apple.dock.external.extra.arm64](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.dock.external.extra.arm64%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.dock.external.extra.arm64%3A%20&process=com.apple.dock.external.extra.arm64) |

## What it does

Security researcher Csaba Fitzl identified this XPC service inside Dock.app as the system process that Apple documents for loading Dock tile plug-ins, and says it loads only external ones. Its entitlements turn off library validation, so it can load code that Apple did not sign.

**History.** A macOS 10.15.7 crash report from February 2021 shows the name without the arm64 suffix; the arm64 name appears in research from September 2023. Since macOS 14.4, plug-ins from apps the user has not launched are not loaded.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.dock.external.extra.arm64"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Dock.app/Contents/XPCServices/com.apple.dock.external.extra.arm64.xpc/Contents/MacOS/com.apple.dock.external.extra.arm64`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Third-party apps that are not open cannot customize their Dock icon or Dock menu. ([inferred](https://developer.apple.com/documentation/appkit/nsdocktileplugin.md))

**Supported way to turn it off.** System Settings \> General \> Login Items & Extensions \> Dock Tiles (click the Info button). This controls the installed extensions, not the process itself.

## Why it gets busy

- Login, or adding an app with a Dock tile plug-in to the Dock. ([documented](https://developer.apple.com/documentation/appkit/nsdocktileplugin.md))
- A faulty plug-in that crashes the process repeatedly. In 2026, users reported this with the Codex desktop app, whose plug-in called itself without end. ([reported](https://github.com/openai/codex/issues/27694))

**Normal or not?** It is expected to run when an app with a Dock tile plug-in is in the Dock, even if that app is closed. Repeated crash reports that name a plug-in point to a problem in that plug-in.

## What you can do

- Find the plug-in named in the crash report, turn off that app's Dock Tile extension in System Settings \> General \> Login Items & Extensions, then restart the Mac. Codex users reported that this stopped the crashes. **Risk:** The app loses its custom Dock icon state, badges and Dock menu items, but its files are not changed. ([reported](https://github.com/openai/codex/issues/27694))
- Remove the app that owns the faulty plug-in from the Dock. One Codex user reported that this stopped the plug-in from loading. **Risk:** You lose the Dock shortcut, and the plug-in can load again if you add the app back. ([reported](https://github.com/openai/codex/issues/27776))

## What it can reach

- **Entitlements:** 4, among them security controls (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Security controls:** `com.apple.private.amfi.version-restriction`

**Other:** `com.apple.private.responsibility.set-hosted-path`, `com.apple.private.responsibility.set-to-self.at-launch`, `com.apple.security.cs.disable-library-validation`

</details>

## Files

- `<App>.app/Contents/PlugIns/`: An app's Dock tile plug-in, named by the NSDockTilePlugIn key in the app's Info.plist. ([source](https://theevilbit.github.io/beyond/beyond_0032))

## Security history

- [CVE-2024-23244](https://support.apple.com/en-us/120895), fixed in macOS Sonoma 14.4: An app from a standard user account may be able to escalate privilege after admin user login. Apple names the component Dock, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Codex Desktop 26.609.30741 crashes Dock external extra via CodexDockTilePlugin setDockTile recursion on macOS](https://github.com/openai/codex/issues/27694) (GitHub, 2026-06-11): Crash logs, a likely cause, and workarounds with side effects, from several users.
2. [Dock tile plugins persistence](https://www.iru.com/blog/dock-tile-plugins-persistence) (Iru (formerly Kandji), 2024-07-19): The plug-in loading flaw and the check added in macOS 14.4.
3. [macOS Dock helper crashes recursively in CodexDockTilePlugin setDockTile after app update](https://github.com/openai/codex/issues/27776) (GitHub): Main tracking issue for the Codex crash, with a backtrace and other users' reports.
4. [Beyond the good ol' LaunchAgents - 32 - Dock Tile Plugins](https://theevilbit.github.io/beyond/beyond_0032) (theevilbit blog, 2023-09-29): How plug-ins load, and which exec and library load events defenders should monitor.
5. [Dock extras crashes after updating](https://forum.emclient.com/t/dock-extras-crashes-after-updating/70925) (eM Client forum, 2021-02-20): Older crash report that lists another app's Dock tile plug-in.

## Not known yet

- Result of removing it
- What it connects to

## Discuss com.apple.dock.external.extra.arm64

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.dock.external.extra.arm64](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.dock.external.extra.arm64%3A%20&process=com.apple.dock.external.extra.arm64) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.dock.external.extra.arm64%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.dock.external.extra.arm64.md)
