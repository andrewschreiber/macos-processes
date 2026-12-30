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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | DVD Player, DVD drives |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about setregion](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22setregion%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=setregion%3A%20&process=setregion) |

## What it does

This launchd daemon runs as root, offers the Mach service com.apple.dvdplayback.setregion\_service and, per its man page, has no command line interface. Apple says a DVD plays only if its region code matches the drive's, which is set the first time a coded DVD is played.

**History.** The man page is dated December 5, 2006, but a forum post from October 30, 2005 already mentions it and /usr/bin/setregion.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.setregion"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/bin/setregion`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- DVD Player probably could not set or change a drive's region code. (inferred)

## Why it gets busy

- Probably runs when a drive first plays a coded DVD, or when you agree to change its region in DVD Player. ([inferred](https://support.apple.com/guide/dvd-player/cpdv1503/mac))

## What you can do

- If the regions do not match, insert the disc and choose its region when DVD Player asks. **Risk:** Only five region settings, including the original; the fifth change is permanent. ([documented](https://support.apple.com/guide/dvd-player/cpdv1503/mac))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 1, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.dvdplayback.setregion_service`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

</details>

## launchd jobs

- `com.apple.dvdplayback.setregion` (daemon): `/System/Library/LaunchDaemons/com.apple.dvdplayback.setregion.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss setregion

Seen it use too much CPU, or know what is missing here? [Open an issue about setregion](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=setregion%3A%20&process=setregion) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22setregion%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/setregion.md)
