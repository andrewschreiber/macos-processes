---
name: "pbs"
summary: "Finds the Services that apps and service bundles offer and supplies the list for the Services menu."
summary_basis: documented
path: "/System/Library/CoreServices/pbs"
kind: agent
launchd_labels: ["com.apple.pbs"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# pbs

Finds the Services that apps and service bundles offer and supplies the list for the Services menu.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Services menu in the app menu, Services in the shortcut (right-click) menu, System Settings \> Keyboard \> Keyboard Shortcuts \> Services |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about pbs](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22pbs%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=pbs%3A%20&process=pbs) |

## What it does

This per-user agent caches the Services declarations in each Info.plist, so it does not scan the whole system at every boot. It is not related to the pasteboard, which pboard manages.

**History.** The man page says pbs first appeared in NextStep and once did jobs from pasteboard management to Unicode glyph generation. Now it only handles Services.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.pbs"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/pbs`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.6 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Services menu probably cannot be filled or updated, so other apps' Services may be missing. ([inferred](https://keith.github.io/xcode-man-pages/pbs.8.html))

**Supported way to turn it off.** System Settings \> Keyboard \> Keyboard Shortcuts \> Services: deselect items to hide them from the Services menu. This is not described as a way to turn pbs off.

## Why it gets busy

- A complete rescan after its cache was erased with pbs -flush, which the man page warns may be very expensive. ([documented](https://keith.github.io/xcode-man-pages/pbs.8.html))
- Apps that were installed or changed. pbs detects them through file system events and probably rereads their Services information. ([inferred](https://keith.github.io/xcode-man-pages/pbs.8.html))

**Normal or not?** pbs normally appears when Services are first needed after login. A long, heavy scan is expected after its cache was erased.

## What you can do

- If a new or changed Service is missing, run /System/Library/CoreServices/pbs in Terminal with no options to rescan immediately. **Risk:** Low. Apple says the tool is for debugging only, has no guaranteed interface, and may be removed in a future version. ([documented](https://developer.apple.com/library/content/documentation/Cocoa/Conceptual/SysServices/Articles/providing.html))
- If a renamed Service still shows its old name, run /System/Library/CoreServices/pbs -update, which a blog author reports corrected the names. **Risk:** The 2018 report does not explain what the command does. It may use CPU and disk for a while. ([reported](https://blog.gete.net/2018/09/20/reinitialiser-la-liste-des-services-de-macos/))
- If a Service is still missing, run /System/Library/CoreServices/pbs -flush, then open a Services menu to build a new list. **Risk:** Erases the Services cache and resets pbs; the next scan may be very expensive. The man page says installing a new Service alone does not require a flush. ([reported](https://eclecticlight.co/2018/01/22/at-your-service-services-menus/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 1, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.pbs.fetch_services`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

</details>

## Files

- `~/Library/Preferences/com.apple.ServicesMenu.Services.plist`: List of available Services, according to a 2018 article. Not confirmed for current macOS. ([source](https://eclecticlight.co/2018/01/22/at-your-service-services-menus/))
- `~/Library/Preferences/pbs.plist`: Preferences domain named pbs. A 2017 forum thread reads Services' on and off states from its NSServicesStatus key but does not give this folder. Not confirmed for current macOS. ([source](https://www.macscripter.net/t/applescript-to-manage-keyboard-contextual-services/70314))

## launchd jobs

- `com.apple.pbs` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.pbs.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Providing a Service](https://developer.apple.com/library/content/documentation/Cocoa/Conceptual/SysServices/Articles/providing.html) (Apple Developer Documentation Archive): Apple's developer guide on where to install a Service and how to test it with pbs.
2. [Réinitialiser la liste des Services de macOS](https://blog.gete.net/2018/09/20/reinitialiser-la-liste-des-services-de-macos/) (blog.gete.net, 2018-09-20): French post on a renamed Service that kept its old name until a pbs command reset the menu.
3. [At your service: Services menus](https://eclecticlight.co/2018/01/22/at-your-service-services-menus/) (The Eclectic Light Company, 2018-01-22): How Services are collected and how to check whether a missing one was recognized.
4. [Applescript to manage keyboard contextual services](https://www.macscripter.net/t/applescript-to-manage-keyboard-contextual-services/70314) (MacScripter, 2017-01-16): How the pbs preferences store each Service's state, written for macOS Sierra.

## Not known yet

- Result of removing it
- What it connects to

## Discuss pbs

Seen it use too much CPU, or know what is missing here? [Open an issue about pbs](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=pbs%3A%20&process=pbs) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22pbs%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/pbs.md)
