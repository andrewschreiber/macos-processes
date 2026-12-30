---
name: "linkd"
summary: "Lets Siri and Shortcuts interact with apps through their App Intents interfaces."
summary_basis: documented
path: "/usr/libexec/linkd"
kind: agent
launchd_labels: ["com.apple.linkd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# linkd

Lets Siri and Shortcuts interact with apps through their App Intents interfaces.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Siri, Shortcuts, App actions built with App Intents |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about linkd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22linkd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=linkd%3A%20&process=linkd) |

## What it does

Apple's man page also calls this per-user launchd agent AppIntentsDaemon. It offers services for an app registry, automatic shortcuts, suggestions and a transcript, and its entitlements include launching apps and sending Apple events.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.linkd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/linkd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 9.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 2.37 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Siri and Shortcuts probably lose access to apps' App Intents actions. (inferred)
- Control widgets crashed with linkd and siriactionsd disabled on iPadOS 27.2.1 modified to run on other hardware; not tested on a Mac. ([reported](https://github.com/tiann/iDroid/pull/1113))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceAppleEvents`, `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyDocumentsFolder`, `kTCCServiceSystemPolicyDownloadsFolder`.
- **Entitlements:** 28, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** 11, for example `com.apple.linkd.application-service`, `com.apple.linkd.autoShortcut`, `com.apple.linkd.cliSupport`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.PerfPowerServices.data-donation`, `com.apple.application-identifier`, `com.apple.chronoservices`, `com.apple.duet.activityscheduler.allow`, `com.apple.frontboard.launchapplications`, `com.apple.linkd.registry`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.usage_oracle`, `com.apple.private.MobileContainerManager.allowed`, `com.apple.private.appintents.connection`, `com.apple.private.appintents.exception.allow-foreign-bundle-identifiers`, `com.apple.private.appintents.extension-host`, `com.apple.private.appintents.live-entities.admin`, `com.apple.private.appintents.live-entities.write`, `com.apple.private.appleevents.allowedtosend`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.chrono-extension-host`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.dmd.policy`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.mailservice.delivery`, `com.apple.private.security.daemon-container`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.process-state`, `com.apple.security.automation.apple-events`

</details>

## launchd jobs

- `com.apple.linkd` (agent): `/System/Library/LaunchAgents/com.apple.linkd.plist`

## Security history

- [CVE-2026-28995](https://support.apple.com/en-us/127115), fixed in macOS Tahoe 26.5: A malicious app may be able to break out of its sandbox. Apple names the App Intents component, not linkd itself. Apple names the component App Intents, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Unable to find AppShortcutProvider](https://developer.apple.com/forums/thread/792640) (Apple Developer Forums): Shows linkd log errors when an app's shortcuts do not appear on macOS Tahoe.
2. [fwprep: siriactionsd and linkd on demand, so Control widgets make their intents](https://github.com/tiann/iDroid/pull/1113) (GitHub, 2026-12-12): Traces the Control widget crashes on modified iPadOS, not macOS, to the disabled services.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss linkd

Seen it use too much CPU, or know what is missing here? [Open an issue about linkd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=linkd%3A%20&process=linkd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22linkd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/linkd.md)
