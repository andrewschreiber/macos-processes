---
name: "mediasharingd"
summary: "Shares your media library through Media Sharing and Home Sharing, running separately for each logged-in user."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/AMPSharing.framework/Versions/A/Support/mediasharingd"
kind: agent
launchd_labels: ["com.apple.amp.mediasharingd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mediasharingd

Shares your media library through Media Sharing and Home Sharing, running separately for each logged-in user.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | At login, restarted under conditions |
| Connected with | Media Sharing in System Settings, Home Sharing, Share media with guests, Music app library sharing, Share photos with Apple TV |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26, 27) |
| Discuss | [GitHub issues about mediasharingd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mediasharingd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mediasharingd%3A%20&process=mediasharingd) |

## What it does

launchd starts it at login and keeps it alive, so its presence alone does not show that sharing is on. Apple's man page says it has no configuration options and that users should not run it manually; it is separate from sharingd and from mediaanalysisd, which analyzes photos.

**History.** The man page is dated December 10, 2018. The CIS benchmark dates Apple's Media Sharing control to macOS 10.15.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.amp.mediasharingd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AMPSharing.framework/Versions/A/Support/mediasharingd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Home Sharing from this Mac to your other devices would probably stop. (inferred)
- Library sharing with guests on the same network would probably stop. (inferred)

**Supported way to turn it off.** System Settings \> General \> Sharing \> Media Sharing (off)

## Why it gets busy

**Normal or not?** Several users report a brief firewall prompt at startup or login that asks whether mediasharingd may accept incoming connections. The process at Apple's system path is part of macOS.

## What you can do

- If you do not share your library, turn off Media Sharing in System Settings \> General \> Sharing. **Risk:** Other devices and guests on your network lose access to this Mac's media library. ([documented](https://support.apple.com/guide/mac-help/set-up-media-sharing-on-mac-mchlp13371337/mac))
- If the firewall prompt flashes at startup, turn a Media Sharing option on and off again to keep it open, then choose Allow or Deny to save a rule. **Risk:** Deny can block library sharing from this Mac. Sharing is briefly on. Some users say the prompt came back. ([reported](https://web.archive.org/web/20261116225741/https://discussions.apple.com/thread/252913330), not rechecked)
- If the firewall rule reverts after a restart, require an administrator password for systemwide settings, then set the rule again. **Risk:** Systemwide settings changes then need an administrator password. One user's workaround. ([reported](https://web.archive.org/web/20261116085622/https://discussions.apple.com/thread/254551313), not rechecked)

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.amp.mediasharingd`.
- **Network:** When Media Sharing is on, a listening service offers the library to other devices on the local network. Home Sharing needs all devices on the same Wi-Fi or Ethernet network.

<details><summary>All entitlements</summary>

**Other:** `com.apple.amp.library.sharing`, `com.apple.application-identifier`

</details>

## Files

- `~/Library/Preferences/com.apple.amp.mediasharingd.plist`: Per-user preferences. The home-sharing-enabled key holds the Home Sharing state: 1 is on, 0 is off. ([source](https://www.automox.com/worklets/disable-media-sharing-mac))

## Management profile keys

- `allowMediaSharingModification (com.apple.applicationaccess)`: If false, blocks changes to Media Sharing settings. Requires macOS 15.1 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.amp.mediasharingd` (agent): `/System/Library/LaunchAgents/com.apple.amp.mediasharingd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Mediasharingd pop-up](https://web.archive.org/web/20261116225741/https://discussions.apple.com/thread/252913330) (Apple Community, archived copy): Users discuss saving a firewall choice to stop the prompt, with mixed results.
2. [Importing Music Gives: Do you want the application "mediasharingd" to accept incoming connections?](https://web.archive.org/web/20261116204253/https://discussions.apple.com/thread/253126748) (Apple Community, archived copy): A user saw the firewall prompt begin after importing MP3s into Music.

## Not known yet

- Result of removing it
- Why it gets busy

## Discuss mediasharingd

Seen it use too much CPU, or know what is missing here? [Open an issue about mediasharingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mediasharingd%3A%20&process=mediasharingd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mediasharingd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mediasharingd.md)
