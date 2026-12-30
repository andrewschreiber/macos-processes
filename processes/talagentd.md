---
name: "talagentd"
summary: "Saves and restores app windows so apps can reopen where you left off, a macOS feature known as Resume."
summary_basis: reported
path: "/System/Library/CoreServices/talagentd"
kind: agent
launchd_labels: ["com.apple.talagent"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# talagentd

Saves and restores app windows so apps can reopen where you left off, a macOS feature known as Resume.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On a schedule |
| Connected with | Windows that reopen when you open an app again, Reopen windows when logging back in, Close windows when quitting an application (Desktop & Dock settings) |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about talagentd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22talagentd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=talagentd%3A%20&process=talagentd) |

## What it does

Apple's man page calls this per-user agent a helper for the Transparent App Lifecycle feature. It provides AppKit's window restoration storage and keeps encrypted pictures of windows.

**History.** The talagent tool first appeared in Mac OS X 10.7. Since macOS 15, a protected container belonging to talagentd holds the saved state.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.talagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/talagentd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 14 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.39 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps may hang at launch if talagentd is stuck, because AppKit waits for it. One developer traced a two-hour hang to a keychain read inside talagentd. ([reported](https://github.com/zero-abd/teamree/pull/170))
- Apps would probably not restore their earlier windows. (inferred)

**Supported way to turn it off.** System Settings \> Desktop & Dock \> Windows \> Close windows when quitting an application. This stops windows from reopening, but is not documented to stop talagentd itself.

## Why it gets busy

- An app with restorable windows constantly changes its content. One Ghostty user on macOS 26.5.2 measured about 2.1 GB of writes in 17 hours, which the Ghostty maintainers had not confirmed. ([reported](https://github.com/ghostty-org/ghostty/discussions/13354))
- Periodic key rotation, which re-encrypts all existing window bitmaps. ([documented](https://keith.github.io/xcode-man-pages/talagent.8.html))

## What you can do

- If Ghostty causes the disk writes, set window-save-state to never in its configuration and reload it. The reporter saw writes stop within seconds. **Risk:** Ghostty loses its window layout across restarts. ([reported](https://github.com/ghostty-org/ghostty/discussions/13354))
- If one app reopens unwanted windows, hold Shift while opening it. **Risk:** The app forgets its last open windows. ([documented](https://support.apple.com/en-us/102318))

## What it can reach

- **Entitlements:** 5, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.appkit.restoration_storage`, `com.apple.window_proxies`, `com.apple.window_proxies.startup`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.containers`

**Other:** `com.apple.private.security.daemon-container`, `com.apple.private.skylight.session_persistence`, `com.apple.private.talagent.signature_update`, `com.apple.private.windowmanager.stubs`

</details>

## Files

- `~/Library/Daemon Containers/<UUID>/Data/Library/Saved Application State/`: Saved state on macOS 15 and later, in UUID-named folders. Reading it needs Full Disk Access. ([source](https://docs.velociraptor.app/exchange/artifacts/pages/macos.applications.savedstate/))
- `ApplicationMapping.plist`: Links each UUID folder to its app on macOS 15 and later. ([source](https://github.com/abrignoni/DLEAPP/pull/296))
- `~/Library/Saved Application State/`: Location on macOS 14 and earlier. Sandboxed apps kept theirs inside their own container. ([source](https://mothersruin.com/software/Archaeology/reverse/appstate.html))
- `windows.plist, data.data, window_<number>.data`: Window details, encrypted app state and encrypted window pictures in each saved state folder. ([source](https://mothersruin.com/software/Archaeology/reverse/appstate.html))

## launchd jobs

- `com.apple.talagent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.talagent.plist`

## Security history

- [CVE-2023-40421](https://support.apple.com/en-us/HT213984), fixed in macOS Sonoma 14.1: An app may be able to access sensitive user data. Apple names the component talagent, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS: window-save-state = always causes continuous multi-GB window-snapshot disk writes (talagentd) and slow login/unlock](https://github.com/ghostty-org/ghostty/discussions/13354) (github.com, 2026-07-16): Measures heavy disk writes, with the setting that stopped them and a maintainer's reply.
2. [Launch without waiting on macOS window restoration](https://github.com/zero-abd/teamree/pull/170) (github.com, 2026-09-23): For developers: traces a launch hang to talagentd and shows how the app avoided it.
3. [Archaeology: saved application state](https://mothersruin.com/software/Archaeology/reverse/appstate.html) (mothersruin.com, 2025-08-02): Explains the file formats, encryption keys and macOS 15 move to a daemon container.
4. [Name macOS 15+ saved state folders through ApplicationMapping.plist](https://github.com/abrignoni/DLEAPP/pull/296) (github.com, 2026-09-26): For forensics: matching UUID folders to app names.
5. [MacOS.Applications.SavedState](https://docs.velociraptor.app/exchange/artifacts/pages/macos.applications.savedstate/) (docs.velociraptor.app): For defenders: what saved state can show about app use, and an artifact that collects it.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to

## Discuss talagentd

Seen it use too much CPU, or know what is missing here? [Open an issue about talagentd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=talagentd%3A%20&process=talagentd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22talagentd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/talagentd.md)
