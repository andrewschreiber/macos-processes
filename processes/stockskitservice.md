---
name: "StocksKitService"
summary: "Helper service in Apple's private StocksKit framework that supplies currency conversion rates and other data to Spotlight."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/StocksKit.framework/XPCServices/StocksKitService.xpc/Contents/MacOS/StocksKitService"
kind: XPC service
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# StocksKitService

Helper service in Apple's private StocksKit framework that supplies currency conversion rates and other data to Spotlight.

macOS 15, 26, 27 · Macs and VMs · XPC service, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/stockskitservice)

## Why it gets busy

- Spotlight relaunches and StocksKit reloads the currency rates. ([eclecticlight.co](https://eclecticlight.co/2025/12/02/how-to-restart-spotlight-and-why-you-might-want-to/), reported)

**Normal or not?** It can look up stocks-data-service.v.aaplimg.com with no user action, as one macOS build machine logged, with answers in Apple's 17.0.0.0/8 range.

## What you can do

- To restart Spotlight's copy and reload the currency rates, toggle "Show all filename extensions" in Finder Settings \> Advanced, then toggle it back; Spotlight relaunches. **Risk:** Spotlight quits and reopens, and a Spotlight extension may run into a problem. Return the checkbox to its earlier state. ([eclecticlight.co](https://eclecticlight.co/2025/12/02/how-to-restart-spotlight-and-why-you-might-want-to/), reported)

## Is StocksKitService a virus?

The genuine StocksKitService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.StocksKitService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/StocksKit.framework/XPCServices/StocksKitService.xpc/Contents/MacOS/StocksKitService`.

## Can I disable StocksKitService?

- Spotlight currency conversion would probably fail or use old rates. ([eclecticlight.co](https://eclecticlight.co/2025/12/02/how-to-restart-spotlight-and-why-you-might-want-to/), inferred)

## What does StocksKitService do?

It is an XPC service, so it runs on behalf of another process and has no launchd job of its own. A published log shows launchd running a copy for Spotlight and removing it when Spotlight quit. The binary links the StocksCore and StocksKit frameworks and may make outgoing network connections. Apple has no man page for it.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Spotlight currency conversion.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 55 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 17, among them kernel and hardware (1), Network and iCloud (2). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections, but the build machine log recorded only a DNS query for stocks-data-service.v.aaplimg.com, not a connection.

<details><summary>All 17 entitlements</summary>

**Kernel and hardware**

- `com.apple.security.iokit-user-client-class`

**Network and iCloud**

- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`

**Other**

- `application-identifier`
- `com.apple.itunesstored.private`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.applemediaservices`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.private.security.daemon-container`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.ts.daemon-container`
- `fairplay-client`
- `platform-application`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [ci(macos): allow stocks-data-service.v.aaplimg.com in the view-test job under audit](https://github.com/ArcavenAE/marvel/pull/769) (github.com, 2026-10-08): Build machine monitoring ties a flagged Apple host to this process, with addresses and times.
2. [How to restart Spotlight, and why you might want to](https://eclecticlight.co/2025/12/02/how-to-restart-spotlight-and-why-you-might-want-to/) (eclecticlight.co, 2025-12-02): Log excerpts show the service ending with Spotlight; the article explains the Finder method.

## What is missing

A supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about StocksKitService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=StocksKitService%3A%20&process=StocksKitService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22StocksKitService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
