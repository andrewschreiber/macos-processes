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

macOS 27 · Not seen running yet · angel, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/clockangel)

## Is ClockAngel a virus?

The genuine ClockAngel is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ClockAngel"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ClockAngel.app/Contents/MacOS/ClockAngel`.

## Can I disable ClockAngel?

- Alarm and timer banners or Live Activities may not appear (inferred from entitlements, not tested). (inferred)

## What does ClockAngel do?

This Apple app bundle in CoreServices is run by launchd as an "angel" job with the Mach service com.apple.ClockAngel.mach, links the MobileTimer frameworks, and has private entitlements for the mobile timer service and AlarmKit. Its banner and Live Activity entitlements suggest that it handles display more than timekeeping, but no Apple description was found.

**Starts.** On demand.

**Connected with.** Clock app, Alarms, Timers, Live Activities.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 20. They show what it may do, not what it does.
- **Mach services:** `com.apple.ClockAngel.mach`.

<details><summary>All 20 entitlements</summary>

**Other**

- `application-identifier`
- `com.apple.QuartzCore.secure-mode`
- `com.apple.bannerkit.post`
- `com.apple.developer.weatherkit`
- `com.apple.frontboard.launchapplications`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.usage_oracle`
- `com.apple.private.activitykit.ephemeralActivityRequester`
- `com.apple.private.activitykit.unboundedActivityRequester`
- `com.apple.private.alarmkit.alarmManager`
- `com.apple.private.menubar.allow-scene-override-associated-apps`
- `com.apple.private.mobiletimerd`
- `com.apple.private.sessionkit.custom-platter-target`
- `com.apple.private.sessionkit.permitMultipleProcessInputs`
- `com.apple.private.sessionkit.prominentPresentationAssertionRequester`
- `com.apple.private.sessionkit.sessionRequest`
- `com.apple.runningboard.assertions.angeltarget`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.springboard.sceneaccessory.highlight`

</details>

## launchd jobs

- `com.apple.ClockAngel` (angel): `/System/Library/LaunchAngels/com.apple.ClockAngel.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ClockAngel](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ClockAngel%3A%20&process=ClockAngel) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ClockAngel%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
