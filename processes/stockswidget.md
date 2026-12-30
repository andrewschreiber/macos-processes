---
name: "StocksWidget"
summary: "Probably the widget extension of Apple's Stocks app, supplying its Symbol and Watchlist widgets on the desktop and in Notification Center."
summary_basis: inferred
path: "/System/Applications/Stocks.app/Contents/PlugIns/StocksWidget.appex/Contents/MacOS/StocksWidget"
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

# StocksWidget

Probably the widget extension of Apple's Stocks app, supplying its Symbol and Watchlist widgets on the desktop and in Notification Center.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Stocks app, Stocks widgets on the desktop, Stocks widgets in Notification Center |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about StocksWidget](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22StocksWidget%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=StocksWidget%3A%20&process=StocksWidget) |

## What it does

It links Apple's WidgetKit and Apple News frameworks, which fits the related news stories that the widgets can show where available. It has no launchd job of its own.

**History.** Not new in macOS 27: a Privacy Guides forum post from April 2023 already lists it at the same place inside the Stocks app.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.stocks.widget"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Stocks.app/Contents/PlugIns/StocksWidget.appex/Contents/MacOS/StocksWidget`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 18 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 3.17 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Stocks widgets would probably stop updating. (inferred)

**Supported way to turn it off.** Control-click the Stocks widget on the desktop or in Notification Center, then choose Remove Widget. The Stocks app stays installed.

## Why it gets busy

- Probably when a widget refreshes its prices, charts or news. (inferred)

## What you can do

- If you do not use the Stocks widgets, Control-click each one and choose Remove Widget. This probably removes the main reason for the process to run. **Risk:** You lose prices and news at a glance. You can add the widget again from Edit Widgets, but may need to choose its symbol or watchlist again. ([inferred](https://support.apple.com/guide/mac-help/add-and-customize-widgets-mchl52be5da5/mac))

## What it can reach

- **Entitlements:** 31, among them Network and iCloud (7). They show what it may do, not what it does.
- **Network:** A community Little Snitch rule set lists HTTPS connections to apple-finance.query.yahoo.com and c.apple.news, probably for market data and news. It states no macOS version, so current hosts may differ.

<details><summary>All entitlements</summary>

**Network and iCloud:** `aps-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.application-identifier`, `com.apple.companionappd.connect.allow`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.locationd.effective_bundle`, `com.apple.news.ScoringService.allow`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.appintents-attribution-override`, `com.apple.private.appintents-bundle-absolute-paths`, `com.apple.private.applemediaservices`, `com.apple.private.canGetAppLinkInfo`, `com.apple.private.canModifyAppLinkPermissions`, `com.apple.private.security.container-required`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-only`, `fairplay-client`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Use Stocks widgets on Mac](https://support.apple.com/en-la/guide/stocks/st83ed914f64/6.0/mac/14.0) (Apple Support): Apple's guide to the two widget types and their customization. It does not name the process.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Its files on disk

## Discuss StocksWidget

Seen it use too much CPU, or know what is missing here? [Open an issue about StocksWidget](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=StocksWidget%3A%20&process=StocksWidget) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22StocksWidget%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/stockswidget.md)
