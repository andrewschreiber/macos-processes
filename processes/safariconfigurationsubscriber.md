---
name: "SafariConfigurationSubscriber"
summary: "Applies Safari settings, such as extension rules, that an organization sends to a managed Mac through declarative device management."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/SafariFoundation.framework/Versions/A/XPCServices/SafariConfigurationSubscriber.xpc/Contents/MacOS/SafariConfigurationSubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SafariConfigurationSubscriber

Applies Safari settings, such as extension rules, that an organization sends to a managed Mac through declarative device management.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Safari extensions managed by an organization, Declarative device management (MDM), Safari |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about SafariConfigurationSubscriber](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafariConfigurationSubscriber%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafariConfigurationSubscriber%3A%20&process=SafariConfigurationSubscriber) |

## What it does

It is an XPC service inside the private SafariFoundation framework, and it has Apple's private remote management subscriber entitlement. Published macOS Sequoia logs list it as a configuration subscriber plug-in. In those logs it fetches the com.apple.configuration.safari.extensions.settings type and applies it in user scope. It probably also handles the Safari bookmarks and settings declarations added in macOS 26, but no source found confirms that.

**History.** It appears in macOS Sequoia (15) logs published in August 2025. Apple lists the Safari extension declaration from macOS 15, and the settings and bookmarks declarations from macOS 26.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.SafariShared.SafariConfigurationSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SafariFoundation.framework/Versions/A/XPCServices/SafariConfigurationSubscriber.xpc/Contents/MacOS/SafariConfigurationSubscriber`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- An organization's Safari extension rules would probably not be applied or updated. (inferred)

## Why it gets busy

- Fetching and processing Safari extension configurations, which took a fraction of a second in one macOS Sequoia log, close to a periodic management sync. ([reported](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/))

**Normal or not?** In a macOS Sequoia log, under the com.apple.remotemanagementd subsystem, WBSSafariExtensionsConfigurationApplicator starts and finishes in user scope, followed by \\"Fetching complete.\\"

## What you can do

- If managed extension rules do not apply, have the MDM admin check the declaration against Apple's schema: State must be AlwaysOn without a space, and \* matches all extensions or domains. **Risk:** Affects every targeted user; a \* entry can turn all Safari extensions on or off. ([documented](https://developer.apple.com/forums/thread/764613))
- To see what it did, run: log show --predicate 'subsystem=="com.apple.remotemanagementd"' --info --last 10m **Risk:** Read only; long output may include details of the organization's management setup. ([reported](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/))

## What it can reach

- **Entitlements:** 4, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Safari`

**Other:** `com.apple.application-identifier`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.remotemanagement.subscriber`

</details>

## Management profile keys

- `com.apple.configuration.safari.extensions.settings`: Controls Safari extension state, private browsing use and allowed or denied domains on macOS 15 or later. On Mac it needs supervision and user scope. Logs show this process handling it. ([source](https://developer.apple.com/documentation/devicemanagement/safariextensionsettings.md))
- `com.apple.configuration.safari.settings`: Sets the Safari start page, some restrictions and website privacy defaults on macOS 26 or later. Probably handled by this process, but not confirmed. ([source](https://developer.apple.com/documentation/devicemanagement/safarisettings.md))
- `com.apple.configuration.safari.bookmarks`: Adds managed Safari bookmarks on macOS 26 or later. Probably handled by this process, but not confirmed. ([source](https://developer.apple.com/documentation/devicemanagement/safaribookmarks.md))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Safari Extension state using declarative device management](https://developer.apple.com/forums/thread/764613) (developer.apple.com, 2024-09): An Apple engineer lists the mistakes in a failed Safari extension declaration.
2. [Reading DDM logging on macOS Sequoia](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/) (derflounder.wordpress.com, 2025-08-19): Full log output showing this process at work, with the commands to collect it.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss SafariConfigurationSubscriber

Seen it use too much CPU, or know what is missing here? [Open an issue about SafariConfigurationSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafariConfigurationSubscriber%3A%20&process=SafariConfigurationSubscriber) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafariConfigurationSubscriber%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/safariconfigurationsubscriber.md)
