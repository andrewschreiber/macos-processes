---
name: "micactivityd"
summary: "A Core Audio daemon, per its man page; Apple gives no details, but its entitlements suggest work with microphone activity."
summary_basis: documented
path: "/usr/libexec/micactivityd"
kind: daemon
launchd_labels: ["com.apple.audio.isolated.micactivityd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# micactivityd

A Core Audio daemon, per its man page; Apple gives no details, but its entitlements suggest work with microphone activity.

macOS 15, 26, 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/micactivityd)

## Is micactivityd a virus?

The genuine micactivityd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.micactivityd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/micactivityd`.

## Can I disable micactivityd?

**`launchctl disable`** (`com.apple.audio.isolated.micactivityd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does micactivityd do?

launchd runs it as root under the job com.apple.audio.isolated.micactivityd, with two Mach services and entitlements for hosting a conclave (isolated address spaces grouped with a Darwin daemon, per Apple), managing its own sensor use and suppressing the microphone indicator. Probably it links the normal audio system with isolated microphone processing, but no source found confirms this.

**Starts.** On demand.

**History.** First appeared in macOS 15.4, per its man page.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: microphone.
- **Entitlements:** 7, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.audio.isolated.micacticty.client.service`, `com.apple.audio.isolated.micactivityd`.

<details><summary>All 7 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.audio.AudioComponentRegistrar`
- `com.apple.private.audio.hal.speaker-tap.user-access`
- `com.apple.private.audio.orchestration.registration`
- `com.apple.private.audio.self-manages-sensor`
- `com.apple.private.audio.suppress-mic-indicator`
- `com.apple.private.exclaves.conclave-host`

</details>

## launchd jobs

- `com.apple.audio.isolated.micactivityd` (daemon): `/System/Library/LaunchDaemons/com.apple.audio.micactivityd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about micactivityd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=micactivityd%3A%20&process=micactivityd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22micactivityd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
