---
name: "mbbackgrounduseragent"
summary: "Setup Assistant helper that runs as the user being set up and configures that account from the background."
summary_basis: documented
path: "/System/Library/CoreServices/Setup Assistant.app/Contents/Resources/mbbackgrounduseragent"
kind: agent
launchd_labels: ["com.apple.mbbackgrounduseragent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mbbackgrounduseragent

Setup Assistant helper that runs as the user being set up and configures that account from the background.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/mbbackgrounduseragent)

## Is mbbackgrounduseragent a virus?

The genuine mbbackgrounduseragent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mbbackgrounduseragent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Setup Assistant.app/Contents/Resources/mbbackgrounduseragent`.

## Can I disable mbbackgrounduseragent?

- Probably the parts of user setup that Setup Assistant hands to it; no source lists which settings. (inferred)

## What does mbbackgrounduseragent do?

Its man page says Setup Assistant uses it from background agents or non-Aqua (not graphical login) sessions, and that it is not meant to be invoked directly. It is a launchd agent, com.apple.mbbackgrounduseragent, with a Mach service of the same name.

**Starts.** On demand.

**Connected with.** Setup Assistant.

**History.** The man page is dated November 2, 2016.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.mbbackgrounduseragent`.

## launchd jobs

- `com.apple.mbbackgrounduseragent` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.mbbackgrounduseragent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about mbbackgrounduseragent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mbbackgrounduseragent%3A%20&process=mbbackgrounduseragent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mbbackgrounduseragent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
