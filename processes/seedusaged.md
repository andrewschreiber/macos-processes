---
name: "seedusaged"
summary: "Probably a Feedback Assistant helper for Macs in Apple's beta (seed) program; can open it at login and probably manages its Dock icon."
summary_basis: inferred
path: "/System/Library/CoreServices/Applications/Feedback Assistant.app/Contents/Library/LaunchServices/seedusaged"
kind: agent
launchd_labels: ["com.apple.appleseed.seedusaged","com.apple.appleseed.seedusaged.postinstall"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# seedusaged

Probably a Feedback Assistant helper for Macs in Apple's beta (seed) program; can open it at login and probably manages its Dock icon.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On a schedule, at login |
| Connected with | Feedback Assistant, macOS beta (seed) program |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about seedusaged](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22seedusaged%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=seedusaged%3A%20&process=seedusaged) |

## What it does

It runs as the logged-in user, not as root, and has two launchd agents, of which the one named postinstall starts at load. Its only listed entitlement is for adding an item to the Dock, and Apple has no man page that explains its exact job.

**History.** An April 2014 blog post about the OS X beta seed program already shows it inside Feedback Assistant, then directly in /System/Library/CoreServices. The postinstall agent appears in a list made on macOS 10.15.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.seedusaged"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Applications/Feedback Assistant.app/Contents/Library/LaunchServices/seedusaged`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Feedback Assistant would probably no longer open or join the Dock automatically on a beta Mac. (inferred)

## What you can do

- If Feedback Assistant opens at first login on Macs made from a deployment image, build the image on a public release, not a beta. An administrator reported this for OS X Yosemite. **Risk:** Requires rebuilding the image; the 2014 report may not match current macOS. ([reported](https://macops.ca/yosemite-deployment-images-and-beta-feedback-assistant/))

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.dock.add-item`

</details>

## Files

- `/System/Library/LaunchAgents/com.apple.appleseed.seedusaged.plist`: Launch agent that starts it. ([source](https://macops.ca/yosemite-deployment-images-and-beta-feedback-assistant/))
- `/System/Library/LaunchAgents/com.apple.appleseed.seedusaged.postinstall.plist`: Second agent, listed on macOS 10.15. ([source](https://gist.github.com/dmattera/883a4457b67534df795cdd0fa1651a26?permalink_comment_id=4419893))

## launchd jobs

- `com.apple.appleseed.seedusaged` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.appleseed.seedusaged.plist`
- `com.apple.appleseed.seedusaged.postinstall` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.appleseed.seedusaged.postinstall.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Yosemite deployment images and (Beta) Feedback Assistant](https://macops.ca/yosemite-deployment-images-and-beta-feedback-assistant/) (macops.ca, 2014-10-17): Traces an unexpected launch at login to this agent and names the preference key it sets.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to

## Discuss seedusaged

Seen it use too much CPU, or know what is missing here? [Open an issue about seedusaged](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=seedusaged%3A%20&process=seedusaged) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22seedusaged%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/seedusaged.md)
