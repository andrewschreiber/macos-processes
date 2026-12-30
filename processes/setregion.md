---
name: "setregion"
summary: "Sets a DVD drive's region code for the DVD Player app."
summary_basis: documented
path: "/usr/bin/setregion"
kind: daemon
launchd_labels: ["com.apple.dvdplayback.setregion"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# setregion

Sets a DVD drive's region code for the DVD Player app.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/setregion)

## Why it gets busy

- Probably runs when a drive first plays a coded DVD, or when you agree to change its region in DVD Player. ([support.apple.com](https://support.apple.com/guide/dvd-player/cpdv1503/mac), inferred)

## What you can do

- If the regions do not match, insert the disc and choose its region when DVD Player asks. **Risk:** Only five region settings, including the original; the fifth change is permanent. ([support.apple.com](https://support.apple.com/guide/dvd-player/cpdv1503/mac), documented)

## Is setregion a virus?

The genuine setregion is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.setregion"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/bin/setregion`.

## Can I disable setregion?

- DVD Player probably could not set or change a drive's region code. (inferred)

## What does setregion do?

This launchd daemon runs as root, offers the Mach service com.apple.dvdplayback.setregion\_service and, per its man page, has no command line interface. Apple says a DVD plays only if its region code matches the drive's, which is set the first time a coded DVD is played.

**Starts.** On demand.

**Connected with.** DVD Player, DVD drives.

**History.** The man page is dated December 5, 2006, but a forum post from October 30, 2005 already mentions it and /usr/bin/setregion.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 1, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.dvdplayback.setregion_service`.

<details><summary>All 1 entitlement</summary>

**Private user data**

- `com.apple.private.tcc.allow`

</details>

## launchd jobs

- `com.apple.dvdplayback.setregion` (daemon): `/System/Library/LaunchDaemons/com.apple.dvdplayback.setregion.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about setregion](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=setregion%3A%20&process=setregion) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22setregion%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
