---
name: "ClockAngel"
summary: "Probably shows Clock app alarms and timers as system banners and Live Activities for the logged-in user."
summary_basis: inferred
path: "/System/Library/CoreServices/ClockAngel.app/Contents/MacOS/ClockAngel"
kind: angel
launchd_labels: ["com.apple.ClockAngel"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ClockAngel

Probably shows Clock app alarms and timers as system banners and Live Activities for the logged-in user.

| | |
|---|---|
| Kind | angel |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Clock app, Alarms, Timers, Live Activities |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ClockAngel](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ClockAngel%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ClockAngel%3A%20&process=ClockAngel) |

## What it does

This Apple app bundle in CoreServices is run by launchd as an "angel" job with the Mach service com.apple.ClockAngel.mach, links the MobileTimer frameworks, and has private entitlements for the mobile timer service and AlarmKit. Its banner and Live Activity entitlements suggest that it handles display more than timekeeping, but no Apple description was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ClockAngel"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ClockAngel.app/Contents/MacOS/ClockAngel`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Alarm and timer banners or Live Activities may not appear (inferred from entitlements, not tested). (inferred)

## What it can reach

- **Entitlements:** 20. They show what it may do, not what it does.
- **Mach services:** `com.apple.ClockAngel.mach`.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.QuartzCore.secure-mode`, `com.apple.bannerkit.post`, `com.apple.developer.weatherkit`, `com.apple.frontboard.launchapplications`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.usage_oracle`, `com.apple.private.activitykit.ephemeralActivityRequester`, `com.apple.private.activitykit.unboundedActivityRequester`, `com.apple.private.alarmkit.alarmManager`, `com.apple.private.menubar.allow-scene-override-associated-apps`, `com.apple.private.mobiletimerd`, `com.apple.private.sessionkit.custom-platter-target`, `com.apple.private.sessionkit.permitMultipleProcessInputs`, `com.apple.private.sessionkit.prominentPresentationAssertionRequester`, `com.apple.private.sessionkit.sessionRequest`, `com.apple.runningboard.assertions.angeltarget`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.springboard.sceneaccessory.highlight`

</details>

## launchd jobs

- `com.apple.ClockAngel` (angel): `/System/Library/LaunchAngels/com.apple.ClockAngel.plist`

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

## Discuss ClockAngel

Seen it use too much CPU, or know what is missing here? [Open an issue about ClockAngel](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ClockAngel%3A%20&process=ClockAngel) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ClockAngel%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/clockangel.md)
