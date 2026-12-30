---
name: "APFSUserAgent"
summary: "Asks for the password when a new APFS container holds an encrypted volume, and warns about unsupported features and failed integrity checks."
summary_basis: documented
path: "/System/Library/CoreServices/APFSUserAgent"
kind: agent
launchd_labels: ["com.apple.apfsuseragent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# APFSUserAgent

Asks for the password when a new APFS container holds an encrypted volume, and warns about unsupported features and failed integrity checks.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Unlock dialog for encrypted APFS volumes, External APFS disks, Volume Hash Mismatch notification, Incompatible Features notification |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about APFSUserAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22APFSUserAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=APFSUserAgent%3A%20&process=APFSUserAgent) |

## What it does

This launchd agent runs for the logged-in user, listens for IOKit notifications about APFS, and posts Incompatible Features when macOS refuses to mount a volume or container. Its settings can mute notifications or the unlock dialog until a set date, for all devices or for one volume or container by UUID.

**History.** The macOS Mojave man page, dated April 23, 2017, describes only the container watch and unlock dialog. The September 22, 2021 version adds the notifications and mute settings.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.APFSUserAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/APFSUserAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The password dialog for encrypted volumes in newly connected APFS containers would probably not appear. (inferred)
- Notifications about unsupported features and hash mismatches would probably not appear, but the underlying problem would remain. (inferred)

**Supported way to turn it off.** defaults write com.apple.APFSUserAgent DontUnlockVolume "YYYY-MM-DD HH:MM:SS" turns off the unlock dialog for all volumes until that date. MuteAllNotifications does the same for notifications, but not the dialog.

## Why it gets busy

- A new APFS container appears, for example on a connected disk, and is checked for encrypted volumes. ([documented](https://keith.github.io/xcode-man-pages/APFSUserAgent.8.html))

**Normal or not?** An unlock dialog is expected after a new container with an encrypted volume appears. Volume Hash Mismatch is not routine: Apple's man page says the volume's cryptographic integrity is not valid.

## What you can do

- For Volume Hash Mismatch, reinstall macOS on the affected volume, as the man page advises. **Risk:** Takes time; back up first. ([documented](https://keith.github.io/xcode-man-pages/APFSUserAgent.8.html))
- If Volume Hash Mismatch returns after a reinstall, have the memory tested. For some users, it stopped when they removed or replaced a faulty RAM module. **Risk:** Not every case was RAM, and many Macs have soldered memory. ([reported](https://developer.apple.com/forums/thread/684276), not rechecked)
- For Incompatible Features, update to a newer macOS, which may allow the device to mount. **Risk:** The man page says only that it may help. An older Mac may not support the newer version. ([documented](https://keith.github.io/xcode-man-pages/APFSUserAgent.8.html))
- To stop the prompt for one volume, run: defaults write com.apple.APFSUserAgent "VOLUME-UUID" -dict-add DontUnlockVolume "2099-12-31 23:59:59". Get the UUID from diskutil info. **Risk:** The volume stays locked until something else unlocks it. A Nix user reported that this stopped the prompt but not the underlying login problem. ([reported](https://github.com/DeterminateSystems/nix-installer/issues/1732))

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.
- **Mach services:** `com.apple.usernotifications.delegate.com.apple.apfsuseragent`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.authorization.extract-password`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## Files

- `com.apple.APFSUserAgent (defaults domain)`: Holds the mute settings: each key is an action, each value the date to mute it until. View with: defaults read com.apple.APFSUserAgent ([source](https://keith.github.io/xcode-man-pages/APFSUserAgent.8.html))

## launchd jobs

- `com.apple.apfsuseragent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.apfsuseragent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Volume Hash Mismatch](https://developer.apple.com/forums/thread/684276) (Apple Developer Forums, 2021-07): Long thread on Volume Hash Mismatch, with cases traced to faulty RAM and reinstalls that did not help.
2. [Potential fix for persistent "Nix Store" password prompt on macOS boot](https://github.com/DeterminateSystems/nix-installer/issues/1732) (GitHub, 2025-12-11): Per-volume DontUnlockVolume command for Nix users, with an AI-assisted explanation. A reply disputes that it is a real fix.

## Not known yet

- Result of removing it
- What it connects to

## Discuss APFSUserAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about APFSUserAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=APFSUserAgent%3A%20&process=APFSUserAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22APFSUserAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/apfsuseragent.md)
