---
name: "efilogin-helper"
summary: "Probably builds the text and images for the FileVault login screen that Intel Macs show before macOS starts."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/EFILogin.framework/Resources/efilogin-helper"
kind: daemon
launchd_labels: ["com.apple.efilogin-helper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# efilogin-helper

Probably builds the text and images for the FileVault login screen that Intel Macs show before macOS starts.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/efilogin-helper)

## Why is efilogin-helper using so much CPU?

- The desktop picture changes: users of older macOS versions saw the helper start every time, for example with a live wallpaper app. ([discussions.apple.com](https://web.archive.org/web/20261116224333/https://discussions.apple.com/thread/6686571), reported, not rechecked)
- The pre-boot login screen cache is rebuilt, as a 2013 log shows during a kextcache run. ([community.jamf.com](https://community.jamf.com/general-discussions-2/show-keyboard-input-menu-on-filevault-encrypted-mac-43308), reported)
- The current desktop picture causes trouble: a 2018 article reports 69% CPU use and suggests an Apple picture. ([spider-mac.com](https://spider-mac.com/2018/03/14/il-mistero-del-processo-efilogin-helper-che-impegna-quasi-tutto-il-processore-del-mac/), reported)

## What you can do

- Choose an Apple desktop picture in the wallpaper settings, check in Activity Monitor that the helper has gone quiet, then retry your own. **Risk:** You lose the current wallpaper choice. Reported in 2018, not confirmed for current macOS. ([spider-mac.com](https://spider-mac.com/2018/03/14/il-mistero-del-processo-efilogin-helper-che-impegna-quasi-tutto-il-processore-del-mac/), reported)
- If the wallpaper rotates or a live wallpaper app is in use, switch to one fixed picture or less frequent changes. **Risk:** The wallpaper stops changing by itself. Reports are from old macOS versions. ([discussions.apple.com](https://web.archive.org/web/20261116224333/https://discussions.apple.com/thread/6686571), reported, not rechecked)

## Is efilogin-helper a virus?

The genuine efilogin-helper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.efilogin-helper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/EFILogin.framework/Resources/efilogin-helper`.

## Can I disable efilogin-helper?

- The FileVault login screen on Intel Macs may keep old text, language or background. (inferred)

## What does efilogin-helper do?

It belongs to Apple's private EFILogin framework, and launchd runs it as root on demand. No source found describes what it does on Apple silicon or on current macOS.

**Starts.** On demand.

**Connected with.** FileVault, Login window, Desktop wallpaper.

**History.** It was already in use in June 2013, when an administrator posted a log naming it.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.efilogin-helper`.

## Files

- `/System/Library/Caches/com.apple.corestorage/EFILoginLocalizations`: Localized login screen cache in Apple's published kext\_tools source. This older layout may not exist on current macOS. ([source](https://raw.githubusercontent.com/apple-oss-distributions/kext_tools/main/bootcaches.plist))
- `/Library/Caches/com.apple.desktop.admin.png`: Background image for the encrypted-disk login screen, per the same source. May not exist on current macOS. ([source](https://raw.githubusercontent.com/apple-oss-distributions/kext_tools/main/bootcaches.plist))

## launchd jobs

- `com.apple.efilogin-helper` (daemon): `/System/Library/LaunchDaemons/com.apple.efilogin-helper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Show keyboard input menu on FileVault encrypted Mac](https://community.jamf.com/general-discussions-2/show-keyboard-input-menu-on-filevault-encrypted-mac-43308) (Jamf Nation, 2013-06): Log showing the helper during a pre-boot login cache rebuild. The commands are for old macOS versions.
2. [Il mistero del processo efilogin-helper che impegna quasi tutto il processore del Mac](https://spider-mac.com/2018/03/14/il-mistero-del-processo-efilogin-helper-che-impegna-quasi-tutto-il-processore-del-mac/) (SPIDER-MAC, 2018-03-14): Italian article with the wallpaper workaround. Apple's source does not support its claim that the process checks EFI integrity.
3. [bootcaches.c (kext\_tools)](https://raw.githubusercontent.com/apple-oss-distributions/kext_tools/main/bootcaches.c) (Apple open source on GitHub): Apple code that calls the EFILogin framework to rebuild login screen resources, without naming the helper.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about efilogin-helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=efilogin-helper%3A%20&process=efilogin-helper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22efilogin-helper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
