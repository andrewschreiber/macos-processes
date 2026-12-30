---
name: "PlaceholderSettingsSearchTermsIntents"
summary: "Probably an Apple extension supplying App Intents for System Settings search terms. Apple does not describe it; no public write-up was found."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/PlaceholderSettingsSearchTermsIntents.appex/Contents/MacOS/PlaceholderSettingsSearchTermsIntents"
kind: app extension
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PlaceholderSettingsSearchTermsIntents

Probably an Apple extension supplying App Intents for System Settings search terms. Apple does not describe it; no public write-up was found.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | System Settings |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about PlaceholderSettingsSearchTermsIntents](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PlaceholderSettingsSearchTermsIntents%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PlaceholderSettingsSearchTermsIntents%3A%20&process=PlaceholderSettingsSearchTermsIntents) |

## What it does

This sandboxed ExtensionKit extension links AppIntents and PreferencePanesSupport, and was seen running on macOS 27.3 with no known launchd job. Its entitlements refer to Apple Intelligence availability, local authentication, biometrics and App Intents attribution, which show what it may access, not what it does.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.PlaceholderSettingsSearchTermsIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/PlaceholderSettingsSearchTermsIntents.appex/Contents/MacOS/PlaceholderSettingsSearchTermsIntents`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.25 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 8. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.generativeexperiences.availability.internal`, `com.apple.generativeexperiences.availabilityService`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.appintents-attribution-override`, `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.private.biometrickit.allow-default`, `com.apple.private.bmk.allow`, `com.apple.security.app-sandbox`

</details>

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

## Discuss PlaceholderSettingsSearchTermsIntents

Seen it use too much CPU, or know what is missing here? [Open an issue about PlaceholderSettingsSearchTermsIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PlaceholderSettingsSearchTermsIntents%3A%20&process=PlaceholderSettingsSearchTermsIntents) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PlaceholderSettingsSearchTermsIntents%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/placeholdersettingssearchtermsintents.md)
