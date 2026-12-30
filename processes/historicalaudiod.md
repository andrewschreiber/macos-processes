---
name: "historicalaudiod"
summary: "Probably buffers recent microphone audio for features that need sound from just before they start. Apple says only that it serves Core Audio."
summary_basis: inferred
path: "/usr/libexec/historicalaudiod"
kind: daemon
launchd_labels: ["com.apple.audio.isolated.historicalaudiod"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# historicalaudiod

Probably buffers recent microphone audio for features that need sound from just before they start. Apple says only that it serves Core Audio.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about historicalaudiod](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22historicalaudiod%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=historicalaudiod%3A%20&process=historicalaudiod) |

## What it does

This launchd daemon runs as root and offers two Mach services under com.apple.audio.isolated. Its entitlements include recording past audio data, suppressing the microphone indicator, and hosting a conclave, part of Apple's Secure Exclaves design; the man page does not say which features use it.

**History.** The man page says it first appeared in macOS 15.4.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.historicalaudiod"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/historicalaudiod`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.audio.isolated.historicalaudiod`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

## Why it gets busy

**Normal or not?** One user on macOS 27.0 with a MacBook Pro (Mac17,2) reported a constantly open audio input stream and an empty bundle ID, so microphone monitors may list it as an unnamed recorder.

## What you can do

- If Hey Siri stops working while the Sapphire app runs, update Sapphire. Its developer says the latest update stops counting historicalaudiod as an app using the microphone. **Risk:** Low; changes only Sapphire, not the daemon. ([reported](https://github.com/cshariq/Sapphire/issues/176))

## What it can reach

- **Privacy:** Apple lets it use without asking you: microphone.
- **Entitlements:** 13, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.audio.isolated.historicalaudio.client.service`, `com.apple.audio.isolated.historicalaudiod`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.audio.AudioComponentRegistrar`, `com.apple.coreaudio.CanRecordPastData`, `com.apple.coreaudio.register-internal-aus`, `com.apple.private.audio.dark-wake-audio`, `com.apple.private.audio.hal.aop-audio.user-access`, `com.apple.private.audio.hal.speaker-tap.user-access`, `com.apple.private.audio.notification-wake-audio`, `com.apple.private.audio.orchestration.registration`, `com.apple.private.audio.self-manages-sensor`, `com.apple.private.audio.suppress-mic-indicator`, `com.apple.private.exclaves.conclave-host`, `com.apple.private.mediaexperience.usesecuresession`

</details>

## launchd jobs

- `com.apple.audio.isolated.historicalaudiod` (daemon): `/System/Library/LaunchDaemons/com.apple.historicalaudiod.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Mic usage detector counts \`historicalaudiod\` and opens the mic, which blocks "Hey Siri" · Issue \#176](https://github.com/cshariq/Sapphire/issues/176) (GitHub, 2026-09-26): Logs show how a third-party microphone monitor misread this daemon and blocked Hey Siri. The developer later fixed the app.

## Not known yet

- What stops working without it
- A supported way to turn it off
- Why it gets busy
- What it connects to
- Its files on disk

## Discuss historicalaudiod

Seen it use too much CPU, or know what is missing here? [Open an issue about historicalaudiod](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=historicalaudiod%3A%20&process=historicalaudiod) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22historicalaudiod%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/historicalaudiod.md)
