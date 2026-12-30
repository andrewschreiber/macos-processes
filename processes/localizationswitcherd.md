---
name: "localizationswitcherd"
summary: "Probably helps macOS apply or suggest app language choices. Apple does not document it, and no source found explains its exact job."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/IntlPreferences.framework/Support/localizationswitcherd"
kind: agent
launchd_labels: ["com.apple.localizationswitcherd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# localizationswitcherd

Probably helps macOS apply or suggest app language choices. Apple does not document it, and no source found explains its exact job.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Language & Region settings (probable) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about localizationswitcherd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22localizationswitcherd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=localizationswitcherd%3A%20&process=localizationswitcherd) |

## What it does

This launch agent in Apple's private IntlPreferences framework runs as the logged-in user, with entitlements to launch and terminate apps, look up app containers, and access preferences storage. Read-only access to Intelligence Platform views and private access to the follow-up system suggest it may use on-device data and post suggestions, an inference no source confirms.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.localizationswitcherd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IntlPreferences.framework/Support/localizationswitcherd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.14 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 17, among them private user data (1), protected system storage (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.localizationswitcherd`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.AppDataContainers`, `com.apple.private.security.storage.preferences`

**Other:** `com.apple.frontboard.launchapplications`, `com.apple.intelligenceplatform.View`, `com.apple.multitasking.termination`, `com.apple.multitasking.unlimitedassertions`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.biome.client-identifier`, `com.apple.private.corefollowup.internal`, `com.apple.private.followup`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.springboard.opensensitiveurl`, `platform-application`

</details>

## launchd jobs

- `com.apple.localizationswitcherd` (agent): `/System/Library/LaunchAgents/com.apple.localizationswitcherd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss localizationswitcherd

Seen it use too much CPU, or know what is missing here? [Open an issue about localizationswitcherd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=localizationswitcherd%3A%20&process=localizationswitcherd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22localizationswitcherd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/localizationswitcherd.md)
