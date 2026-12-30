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

macOS 15, 26, 27 · Seen on a Mac, not yet in a VM · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/historicalaudiod)

## Normal or not?

One user on macOS 27.0 with a MacBook Pro (Mac17,2) reported a constantly open audio input stream and an empty bundle ID, so microphone monitors may list it as an unnamed recorder.

## What you can do

- If Hey Siri stops working while the Sapphire app runs, update Sapphire. Its developer says the latest update stops counting historicalaudiod as an app using the microphone. **Risk:** Low; changes only Sapphire, not the daemon. ([github.com](https://github.com/cshariq/Sapphire/issues/176), reported)

## Is historicalaudiod a virus?

The genuine historicalaudiod is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.historicalaudiod"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/historicalaudiod`.

## Can I disable historicalaudiod?

**`launchctl disable`** (`com.apple.audio.isolated.historicalaudiod`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does historicalaudiod do?

This launchd daemon runs as root and offers two Mach services under com.apple.audio.isolated. Its entitlements include recording past audio data, suppressing the microphone indicator, and hosting a conclave, part of Apple's Secure Exclaves design; the man page does not say which features use it.

**Starts.** On demand.

**History.** The man page says it first appeared in macOS 15.4.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: microphone.
- **Entitlements:** 13, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.audio.isolated.historicalaudio.client.service`, `com.apple.audio.isolated.historicalaudiod`.

<details><summary>All 13 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.audio.AudioComponentRegistrar`
- `com.apple.coreaudio.CanRecordPastData`
- `com.apple.coreaudio.register-internal-aus`
- `com.apple.private.audio.dark-wake-audio`
- `com.apple.private.audio.hal.aop-audio.user-access`
- `com.apple.private.audio.hal.speaker-tap.user-access`
- `com.apple.private.audio.notification-wake-audio`
- `com.apple.private.audio.orchestration.registration`
- `com.apple.private.audio.self-manages-sensor`
- `com.apple.private.audio.suppress-mic-indicator`
- `com.apple.private.exclaves.conclave-host`
- `com.apple.private.mediaexperience.usesecuresession`

</details>

## launchd jobs

- `com.apple.audio.isolated.historicalaudiod` (daemon): `/System/Library/LaunchDaemons/com.apple.historicalaudiod.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Mic usage detector counts \`historicalaudiod\` and opens the mic, which blocks "Hey Siri" · Issue \#176](https://github.com/cshariq/Sapphire/issues/176) (GitHub, 2026-09-26): Logs show how a third-party microphone monitor misread this daemon and blocked Hey Siri. The developer later fixed the app.

## What is missing

Why it gets busy, what stops working without it, a supported way to turn it off, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about historicalaudiod](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=historicalaudiod%3A%20&process=historicalaudiod) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22historicalaudiod%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
