---
name: "nlcd"
summary: "Background service for Network Link Conditioner, Apple's developer tool that deliberately slows or degrades a Mac's network for testing."
summary_basis: documented
path: "/usr/libexec/nlcd"
kind: daemon
launchd_labels: ["com.apple.nlcd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# nlcd

Background service for Network Link Conditioner, Apple's developer tool that deliberately slows or degrades a Mac's network for testing.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Network Link Conditioner pane in System Settings, Additional Tools for Xcode, App testing on slow or lossy networks |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about nlcd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22nlcd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=nlcd%3A%20&process=nlcd) |

## What it does

Started by launchd as root, it links the PacketFilter framework and holds the com.apple.pf.allow entitlement, so it probably applies the limits through the macOS packet filter. Its man page says it has no configuration options and should not be run manually.

**History.** The man page is dated December 2, 2011. A community list for OS X 10.10 Yosemite shows nlcd under the launchd label com.apple.NetworkLinkConditioner. In macOS 27.3 the label is com.apple.nlcd.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.nlcd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/nlcd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Network Link Conditioner probably could not apply its simulated conditions. (inferred)

**Supported way to turn it off.** System Settings \> Network Link Conditioner \> off. Present only if installed from Additional Tools for Xcode.

## What you can do

- If the whole Mac's network stays slow or lossy after testing, turn off Network Link Conditioner in System Settings. **Risk:** Invalidates any test in progress. ([reported](https://www.avanderlee.com/debugging/network-link-conditioner-utility/))
- If it stops working after a major macOS upgrade, install the pane from a newer Additional Tools for Xcode package, as Apple did to fix the macOS Sierra failure. **Risk:** Replaces the installed pane; may not fix every failure. ([documented](https://developer.apple.com/forums/thread/66042), not rechecked)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.NetworkLinkConditioner`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.pf.allow`

</details>

## launchd jobs

- `com.apple.nlcd` (daemon): `/System/Library/LaunchDaemons/com.apple.NetworkLinkConditioner.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Network Link conditioner doesn't work on macOS Sierra](https://developer.apple.com/forums/thread/66042) (Apple Developer Forums): Apple support explains why major macOS upgrades can break the tool.
2. [Network Link Conditioner: Simulating Slow Networking](https://www.avanderlee.com/debugging/network-link-conditioner-utility/) (SwiftLee, 2025-01-27): Shows where to get the Mac tool and compares a Simulator-only option.
3. [Network Link Conditioner](https://nshipster.com/network-link-conditioner/) (NSHipster, 2019-07-29): Lists the presets and covers a pane that disappears on macOS 10.14.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss nlcd

Seen it use too much CPU, or know what is missing here? [Open an issue about nlcd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=nlcd%3A%20&process=nlcd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22nlcd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/nlcd.md)
