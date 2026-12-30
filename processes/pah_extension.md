---
name: "PAH_Extension"
summary: "Extension inside Apple's PressAndHold input method, which shows the accent menu when you hold down a letter key."
summary_basis: reported
path: "/System/Library/Input Methods/PressAndHold.app/Contents/PlugIns/PAH_Extension.appex/Contents/MacOS/PAH_Extension"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PAH\_Extension

Extension inside Apple's PressAndHold input method, which shows the accent menu when you hold down a letter key.

| | |
|---|---|
| Kind | app extension |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Accent menu when you hold a letter key, Typing in apps that support the accent menu, Key repeat, which the accent menu replaces for some letters |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about PAH\_Extension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PAH_Extension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PAH_Extension%3A%20&process=PAH_Extension) |

## What it does

It is sandboxed and links Apple's InputMethodKit and TextInput frameworks. No Apple page that describes the process by name was found.

**History.** A how-to on custom accents says that the accent files moved in macOS Sierra, from the Resources folder of PressAndHold.app into PAH\_Extension.appex.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.PressAndHold"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Input Methods/PressAndHold.app/Contents/PlugIns/PAH_Extension.appex/Contents/MacOS/PAH_Extension`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably no accent menu when you hold a letter key. (inferred)

**Supported way to turn it off.** defaults write -g ApplePressAndHoldEnabled -bool false, then log out and back in, turns the accent menu off. Third-party guides say System Settings has no switch for it.

## What you can do

- To make held letters repeat, run: defaults write -g ApplePressAndHoldEnabled -bool false. Then log out and back in. **Risk:** The accent menu no longer appears when you hold a key. Set the value to true and log in again to bring it back. ([reported](https://eclecticlight.co/2016/03/30/holding-down-keys-accents-or-repeat/))
- To change one app, write ApplePressAndHoldEnabled as false to its bundle ID instead of the global domain, then quit and reopen it. **Risk:** Only that app loses the accent menu. ([reported](https://trymainspring.com/blog/disable-press-and-hold-accents-mac))
- If the accent menu is missing, run: defaults write -g ApplePressAndHoldEnabled -bool true. Then log out and back in. **Risk:** Held letters with accent choices stop repeating. ([reported](https://eclecticlight.co/2016/03/30/holding-down-keys-accents-or-repeat/))

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.security.app-sandbox`, `com.apple.security.files.user-selected.read-only`, `com.apple.security.temporary-exception.mach-register.global-name`

</details>

## Files

- `/System/Library/Input Methods/PressAndHold.app/Contents/PlugIns/PAH_Extension.appex/Contents/Resources/`: Held each keyboard's accent lists as of macOS Sierra. A 2024 commenter could not find them in Ventura, and the location in macOS 27 is not confirmed. ([source](https://georgegarside.com/blog/macos/custom-characters-accent-popup-osx/))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Enter characters with accent marks on Mac](https://support.apple.com/guide/mac-help/enter-characters-with-accent-marks-on-mac-mh27474/mac) (support.apple.com): Apple's accent menu instructions, noting that accent marks are not available in all apps.
2. [Holding down keys: accents or repeat?](https://eclecticlight.co/2016/03/30/holding-down-keys-accents-or-repeat/) (eclecticlight.co, 2016-03-30): Explains accents versus key repeat, and why the change needs a new login.
3. [Custom characters in the accent popup on OS X](https://georgegarside.com/blog/macos/custom-characters-accent-popup-osx/) (georgegarside.com, 2015-01-05): Shows where older macOS versions stored the accent lists. Comments cover later versions that made the files read-only.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- What it connects to

## Discuss PAH\_Extension

Seen it use too much CPU, or know what is missing here? [Open an issue about PAH\_Extension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PAH_Extension%3A%20&process=PAH_Extension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PAH_Extension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/pah_extension.md)
