---
name: "ioupsd"
summary: "Tracks the state of an uninterruptible power supply (UPS). macOS starts it when a supported UPS is connected."
summary_basis: documented
path: "/usr/libexec/ioupsd"
kind: daemon
launchd_labels: ["com.apple.ioupsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ioupsd

Tracks the state of an uninterruptible power supply (UPS). macOS starts it when a supported UPS is connected.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | UPS connected by USB, System Settings \> Energy \> UPS Options, pmset -g ps |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ioupsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ioupsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ioupsd%3A%20&process=ioupsd) |

## What it does

The man page says configd's PowerManagement plugin launches it and that most HID-compliant USB UPS devices get basic support, with anything more left to the manufacturer. On macOS 27.3 it also has a launchd job, com.apple.ioupsd, that runs as root.

**History.** The man page is dated October 25, 2005, so the daemon is at least that old.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ioupsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ioupsd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- macOS would probably stop getting current UPS battery and power status. (inferred)
- Automatic shutdown on UPS power would probably not work, because it depends on UPS battery level and remaining time. (inferred)

## Why it gets busy

**Normal or not?** Expected on a Mac with a supported UPS connected.

## What you can do

- Run pmset -g ps in Terminal to see battery and UPS status, and compare it with the UPS display. **Risk:** None. It only reads status. ([documented](https://keith.github.io/xcode-man-pages/pmset.1.html))
- On a desktop Mac, check the shutdown conditions in System Settings \> Energy \> UPS Options. The Mac shuts down when the first selected condition is met. **Risk:** A wrong threshold can shut the Mac down too early, or too late to finish on UPS battery. ([documented](https://support.apple.com/guide/mac-help/mchlp2987/mac))
- If macOS does not see the UPS and apcupsd is installed, NUT says apcupsd's default install adds a kernel extension that blocks macOS. To use NUT's driver, it says to run apcupsd-uninstall and reboot. **Risk:** You lose apcupsd's monitoring and shutdown rules. The advice may not fit current apcupsd or macOS versions. ([reported](https://networkupstools.org/docs/man/macosx-ups.html))

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events.
- **Entitlements:** 4, among them private user data (1), kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.private.accessories.showallconnections`, `com.apple.private.powersource-read`

</details>

## Files

- `/Library/Preferences/SystemConfiguration/com.apple.PowerManagement.plist`: Where pmset saves power settings; a system file, not one shown to belong to ioupsd. ([source](https://keith.github.io/xcode-man-pages/pmset.1.html))

## launchd jobs

- `com.apple.ioupsd` (daemon): `/System/Library/LaunchDaemons/com.apple.ioupsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [IOUPSD(8) System Manager's Manual](https://keith.github.io/xcode-man-pages/ioupsd.8.html) (keith.github.io, 2005-10-25): Web copy of Apple's man page, with related links.
2. [ioupsd crashing + UPS shutdown not working](https://forums.macrumors.com/threads/ioupsd-crashing-ups-shutdown-not-working.2240720/) (MacRumors Forums): A Mac Pro owner reports repeated ioupsd crashes with a CyberPower UPS on USB.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- What it connects to

## Discuss ioupsd

Seen it use too much CPU, or know what is missing here? [Open an issue about ioupsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ioupsd%3A%20&process=ioupsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ioupsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ioupsd.md)
