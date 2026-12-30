---
name: "feedbackd"
summary: "Background agent that launches Apple's feedback tools, such as Feedback Assistant."
summary_basis: documented
path: "/usr/libexec/feedbackd"
kind: agent
launchd_labels: ["com.apple.feedbackd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# feedbackd

Background agent that launches Apple's feedback tools, such as Feedback Assistant.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Feedback Assistant |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about feedbackd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22feedbackd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=feedbackd%3A%20&process=feedbackd) |

## What it does

It runs as the logged-in user, not root, and probably handles Feedback Assistant's notifications, since one of its Mach services is a notification delegate for that app. Its man page says it has no configuration options and should not be run manually; it is unrelated to the Linux feedbackd, which drives sounds, haptics, and LEDs.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.feedbackd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/feedbackd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Tools that rely on it to launch them, such as Feedback Assistant, probably would not open that way, and Feedback Assistant notifications may stop. (inferred)

## What it can reach

- **Entitlements:** 17, among them protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.feedbackd.centralized-feedback`, `com.apple.usernotifications.delegate.com.apple.appleseed.FeedbackAssistant`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.frontboard.launchapplications`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-write`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.springboard.CFUserNotification`, `com.apple.springboard.remote-alert`, `com.apple.surfboard.application-service-client`, `platform-application`

</details>

## launchd jobs

- `com.apple.feedbackd` (agent): `/System/Library/LaunchAgents/com.apple.feedbackd.plist`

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

## Discuss feedbackd

Seen it use too much CPU, or know what is missing here? [Open an issue about feedbackd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=feedbackd%3A%20&process=feedbackd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22feedbackd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/feedbackd.md)
