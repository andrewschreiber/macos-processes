---
name: "promotedcontentd"
summary: "Probably fetches ads for Apple's own apps, such as the App Store and News, and handles ad metrics and install attribution."
summary_basis: inferred
path: "/usr/libexec/promotedcontentd"
kind: agent
launchd_labels: ["com.apple.ap.promotedcontentd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# promotedcontentd

Probably fetches ads for Apple's own apps, such as the App Store and News, and handles ad metrics and install attribution.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | App Store ads, Apple News ads, Stocks ads, Personalized Ads setting (Apple Advertising) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about promotedcontentd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22promotedcontentd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=promotedcontentd%3A%20&process=promotedcontentd) |

## What it does

This Apple launch agent runs as the logged-in user and links the AdServices, AdCore and LimitAdTracking frameworks. It has no man page, so its duties are inferred from those names and its launchd services for promoted content, metrics, attribution, signing and an identifier manager.

**History.** It appears in a user's macOS 11 Big Sur beta log posted in August 2020. A Little Snitch user reported that its code identifier changed from com.apple.promotedcontentd to com.apple.ap.promotedcontentd around macOS 13.4.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ap.promotedcontentd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/promotedcontentd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.8 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.47 s in the first hour after startup |
| Wakeups, idle desktop | 54 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Ads in Apple's own apps and reporting of ad views and installs would probably fail. (inferred)

**Supported way to turn it off.** System Settings \> Privacy & Security \> Apple Advertising \> Personalized Ads turns off ad personalization only. Apple says it may not decrease the number of ads, and no source found says it stops the process.

## Why it gets busy

- Developers saw repeated crashes of the Xcode iOS Simulator copy on macOS 13.4.1 with Xcode 14.3.1. One tied each crash to a DNS blocker stopping iadsdk.apple.com. ([reported](https://developer.apple.com/forums/thread/732711), not rechecked)

## What you can do

- If "promotedcontentd quit unexpectedly" keeps appearing while you use Xcode previews or the Simulator, check whether a DNS or content blocker stops iadsdk.apple.com. Allow that host as a test. **Risk:** Allows Apple ad requests to that host; the thread does not confirm that this ends the crashes. ([inferred](https://developer.apple.com/forums/thread/732711), not rechecked)
- One developer stopped the crashes with a local DNS record pointing iadsdk.apple.com to 127.0.0.1. **Risk:** Ad requests to that host fail on every device using that DNS server. Only one person reported success; Apple did not comment. ([reported](https://developer.apple.com/forums/thread/732711), not rechecked)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceUserTracking`.
- **Entitlements:** 37, among them private user data (4), credentials and keys (2), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** 9, for example `com.apple.ap.adservicesd.statusconditionservice`, `com.apple.ap.promotedcontent.attributionservice`, `com.apple.ap.promotedcontent.identifiermanager`.
- **Network:** It probably requests ads from iadsdk.apple.com; developers linked its crashes to blocked or failed connections there. A Little Snitch user on macOS 13.4 also reported a connection attempt to device-config.pcms.apple.com. No Apple page found explains either host.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.calendar.has-adopted-modern-request-access-methods`, `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.read`, `com.apple.private.tcc.manager.check-by-audit-token`

**Credentials and keys:** `com.apple.private.keychain.sysbound`, `keychain-access-groups`

**Network and iCloud:** `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `adi-client`, `com.apple.CommCenter.fine-grained`, `com.apple.ap.signingservice.client`, `com.apple.assertiond.app-state-monitor`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.accounts.allaccounts`, `com.apple.private.ap.idmanager`, `com.apple.private.applemediaservices`, `com.apple.private.appstored`, `com.apple.private.fairplay.FPDI`, `com.apple.private.fpsd.client`, `com.apple.private.iad.opt-in-control`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.security.daemon-container`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.ts.mobile-keybag-access`, `com.apple.security.ts.tmpdir`, `com.apple.trial.client`, `fairplay-client`, `platform-application`, `seatbelt-profiles`

</details>

## Management profile keys

- `allowApplePersonalizedAdvertising`: In the com.apple.applicationaccess payload, false limits Apple personalized advertising. It requires macOS 12 or later and is not available with User Enrollment. Apple does not say it stops this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.ap.promotedcontentd` (agent): `/System/Library/LaunchAgents/com.apple.ap.promotedcontentd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [promotedcontentd continuously crashes when iadsdk.apple.com is DNS blocked](https://developer.apple.com/forums/thread/732711) (Apple Developer Forums, 2023-06): Shows the crash type, the Simulator copy's path, and one developer's DNS workaround.
2. [Apple Advertising & Privacy](https://www.apple.com/legal/privacy/data/en/apple-advertising/) (Apple): Apple explains which apps show ads, what data it receives, and which settings apply, without naming the process.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Its files on disk

## Discuss promotedcontentd

Seen it use too much CPU, or know what is missing here? [Open an issue about promotedcontentd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=promotedcontentd%3A%20&process=promotedcontentd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22promotedcontentd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/promotedcontentd.md)
