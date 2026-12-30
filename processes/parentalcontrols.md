---
name: "ParentalControls"
summary: "Probably the per-user helper app for Screen Time and the older Parental Controls, handling windows and requests."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/FamilyControls.framework/Resources/ParentalControls.app/Contents/MacOS/ParentalControls"
kind: agent
launchd_labels: ["com.apple.familycontrols.useragent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ParentalControls

Probably the per-user helper app for Screen Time and the older Parental Controls, handling windows and requests.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Screen Time, Parental Controls (older macOS versions) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ParentalControls](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ParentalControls%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ParentalControls%3A%20&process=ParentalControls) |

## What it does

Launchd starts it as an agent from Apple's private FamilyControls framework; it links to AppKit and several Screen Time interface frameworks, and its entitlements cover private Screen Time settings and the asktod service, which suggests a part in permission requests. No Apple description was found, and it is not the same process as parentalcontrolsd.

**History.** Its launchd job, com.apple.familycontrols.useragent, predates Screen Time on the Mac: it appears in a public launchctl listing from February 2016 and a list of macOS 10.15 launch agents.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.familycontrols.useragent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FamilyControls.framework/Resources/ParentalControls.app/Contents/MacOS/ParentalControls`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Supported way to turn it off.** System Settings \> Screen Time \> Manage Screen Time \> turn off App & Website Activity. This ends Screen Time tracking, downtime and app limits; no source confirms that it stops this process.

## What it can reach

- **Entitlements:** 7. They show what it may do, not what it does.
- **Mach services:** `com.apple.familycontrols.useragent`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.askto.responseui.host`, `com.apple.asktod`, `com.apple.private.accounts.allaccounts`, `com.apple.private.logind.spi`, `com.apple.private.screen-time`, `com.apple.private.screen-time-settings`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.familycontrols.useragent` (agent): `/System/Library/LaunchAgents/com.apple.familycontrols.useragent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss ParentalControls

Seen it use too much CPU, or know what is missing here? [Open an issue about ParentalControls](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ParentalControls%3A%20&process=ParentalControls) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ParentalControls%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/parentalcontrols.md)
