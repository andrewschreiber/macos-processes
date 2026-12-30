---
name: "WeatherWidget"
summary: "Supplies the Weather app's widgets, showing conditions and forecasts on the desktop and in Notification Center."
summary_basis: inferred
path: "/System/Applications/Weather.app/Contents/PlugIns/WeatherWidget.appex/Contents/MacOS/WeatherWidget"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# WeatherWidget

Supplies the Weather app's widgets, showing conditions and forecasts on the desktop and in Notification Center.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Weather app, Weather widgets on the desktop, Weather widgets in Notification Center |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about WeatherWidget](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WeatherWidget%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WeatherWidget%3A%20&process=WeatherWidget) |

## What it does

It is a sandboxed WidgetKit extension inside Weather.app, not a launchd job, and runs separately from the app. It links WeatherKit, WeatherDaemon and WidgetKit, and its entitlements allow location access.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.weather.widget"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Weather.app/Contents/PlugIns/WeatherWidget.appex/Contents/MacOS/WeatherWidget`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 19 MB |
| CPU time, idle desktop | 0.92 s in 30 minutes, 1.98 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Weather widgets would probably stop updating. (inferred)

**Supported way to turn it off.** Remove the Weather widgets. On the desktop, Control-click the wallpaper, choose Edit Widgets, then click the widget's Remove button. In Notification Center, Control-click the widget and choose Remove Widget.

## Why it gets busy

- It can get stuck using a lot of CPU; OS X Daily saw this on one Mac and did not find the cause. ([reported](https://osxdaily.com/2024/03/10/fix-weatherwidget-using-heavy-cpu-slowing-a-mac/))

**Normal or not?** Typically uses minimal system resources, says OS X Daily; heavy CPU use that slowed the Mac was the problem case.

## What you can do

- In Activity Monitor, sort by CPU, select WeatherWidget and quit it. In the one report, it reloaded and CPU use returned to normal. **Risk:** Widget may be blank or out of date until it reloads; the problem can return. ([reported](https://osxdaily.com/2024/03/10/fix-weatherwidget-using-heavy-cpu-slowing-a-mac/))
- If it keeps happening, remove the Weather widgets, then add them back if you want them. **Risk:** Loses each widget's size, position and location; not confirmed to cure high CPU use. ([inferred](https://support.apple.com/108996))

## What it can reach

- **Entitlements:** 22, among them private user data (1), protected system storage (1), credentials and keys (1), Network and iCloud (2). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections, probably to fetch weather data. No source opened for this entry names the servers.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.security.personal-information.location`

**Protected system storage:** `com.apple.private.security.storage.Weather`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.chrono.open-urls-direct`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.prompt_behavior`, `com.apple.locationd.prompt_from_background`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccount`, `com.apple.private.applemediaservices`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-write`, `fairplay-client`

</details>

## Security history

- [CVE-2025-31220](https://support.apple.com/en-us/122716), fixed in macOS Sequoia 15.5: A malicious app may be able to read sensitive location information. Apple names the component Weather, not this process.
- [CVE-2024-44290](https://support.apple.com/en-us/121564), fixed in macOS Sequoia 15.1: An app may be able to determine a user's current location. Apple names the component Weather, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Fix WeatherWidget Using Heavy CPU & Slowing a Mac](https://osxdaily.com/2024/03/10/fix-weatherwidget-using-heavy-cpu-slowing-a-mac/) (OS X Daily, 2024-03-10): A first-hand report of high CPU use, with the Activity Monitor steps that ended it.

## Not known yet

- Result of removing it
- Its files on disk

## Discuss WeatherWidget

Seen it use too much CPU, or know what is missing here? [Open an issue about WeatherWidget](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WeatherWidget%3A%20&process=WeatherWidget) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WeatherWidget%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/weatherwidget.md)
