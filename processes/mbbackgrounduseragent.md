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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Setup Assistant |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about mbbackgrounduseragent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mbbackgrounduseragent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mbbackgrounduseragent%3A%20&process=mbbackgrounduseragent) |

## What it does

Its man page says Setup Assistant uses it from background agents or non-Aqua (not graphical login) sessions, and that it is not meant to be invoked directly. It is a launchd agent, com.apple.mbbackgrounduseragent, with a Mach service of the same name.

**History.** The man page is dated November 2, 2016.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mbbackgrounduseragent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Setup Assistant.app/Contents/Resources/mbbackgrounduseragent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the parts of user setup that Setup Assistant hands to it; no source lists which settings. (inferred)

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.mbbackgrounduseragent`.

## launchd jobs

- `com.apple.mbbackgrounduseragent` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.mbbackgrounduseragent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss mbbackgrounduseragent

Seen it use too much CPU, or know what is missing here? [Open an issue about mbbackgrounduseragent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mbbackgrounduseragent%3A%20&process=mbbackgrounduseragent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mbbackgrounduseragent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mbbackgrounduseragent.md)
