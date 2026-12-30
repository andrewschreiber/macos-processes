---
name: "WeatherIntents"
summary: "Probably the Weather extension that answers Siri, Shortcuts or widget settings requests without opening the full app."
summary_basis: inferred
path: "/System/Applications/Weather.app/Contents/PlugIns/WeatherIntents.appex/Contents/MacOS/WeatherIntents"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# WeatherIntents

Probably the Weather extension that answers Siri, Shortcuts or widget settings requests without opening the full app.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Weather app |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about WeatherIntents](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WeatherIntents%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WeatherIntents%3A%20&process=WeatherIntents) |

## What it does

It sits inside Weather.app, runs in the app sandbox with an entitlement for location access, and links Apple's Intents framework. Apple says that framework still supports Shortcuts actions, widget configuration and most existing Siri interactions, but which of these WeatherIntents handles is not documented.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.weather.WeatherIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Weather.app/Contents/PlugIns/WeatherIntents.appex/Contents/MacOS/WeatherIntents`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably any Siri requests, Shortcuts actions or widget location choices it handles; the exact list is not known. (inferred)

## What it can reach

- **Entitlements:** 14, among them private user data (1), protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections, probably to fetch weather or place data, but no source found lists the servers.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.security.personal-information.location`

**Protected system storage:** `com.apple.private.security.storage.Weather`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.locationd.effective_bundle`, `com.apple.private.security.container-required`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.security.system-application`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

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
- Its files on disk

## Discuss WeatherIntents

Seen it use too much CPU, or know what is missing here? [Open an issue about WeatherIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WeatherIntents%3A%20&process=WeatherIntents) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WeatherIntents%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/weatherintents.md)
