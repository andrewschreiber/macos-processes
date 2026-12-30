---
name: "WeatherAppIntents"
summary: "Probably runs the Weather app's actions for system features such as Shortcuts and Siri, without opening the full app."
summary_basis: inferred
path: "/System/Applications/Weather.app/Contents/Extensions/WeatherAppIntents.appex/Contents/MacOS/WeatherAppIntents"
kind: app extension
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# WeatherAppIntents

Probably runs the Weather app's actions for system features such as Shortcuts and Siri, without opening the full app.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Weather app, Shortcuts, Siri |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about WeatherAppIntents](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WeatherAppIntents%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WeatherAppIntents%3A%20&process=WeatherAppIntents) |

## What it does

This sandboxed extension inside Apple's Weather app links the App Intents, WeatherCore and WeatherDaemon frameworks, and its entitlements also cover location and Weather's own storage. No Apple page found describes this process by name.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.weather.WeatherAppIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Weather.app/Contents/Extensions/WeatherAppIntents.appex/Contents/MacOS/WeatherAppIntents`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Weather actions it provides to the system would probably fail; which ones is not documented. (inferred)

## Why it gets busy

- Probably when Shortcuts, Siri or another system feature requests a Weather action. (inferred)

## What it can reach

- **Entitlements:** 24, among them private user data (1), protected system storage (1), credentials and keys (1), Network and iCloud (2). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections, probably to fetch weather data; the sources found do not document the servers.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.security.personal-information.location`

**Protected system storage:** `com.apple.private.security.storage.Weather`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `adi-client`, `application-identifier`, `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.chronoservices`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.locationd.effective_bundle`, `com.apple.private.appintents-bundle-absolute-paths`, `com.apple.private.applemediaservices`, `com.apple.private.security.container-required`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.security.system-application`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-write`, `fairplay-client`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss WeatherAppIntents

Seen it use too much CPU, or know what is missing here? [Open an issue about WeatherAppIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WeatherAppIntents%3A%20&process=WeatherAppIntents) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WeatherAppIntents%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/weatherappintents.md)
