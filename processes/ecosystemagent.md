---
name: "ecosystemagent"
summary: "Shows notices to the logged-in user for the system daemon ecosystemd, such as a warning about Intel-based apps."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/Ecosystem.framework/Support/ecosystemagent"
kind: agent
launchd_labels: ["com.apple.ecosystemagent"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ecosystemagent

Shows notices to the logged-in user for the system daemon ecosystemd, such as a warning about Intel-based apps.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Support Ending for Intel-based Apps notification, Rosetta, Intel-based Apps list in System Settings \> General \> About (related, link to this process not confirmed) |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ecosystemagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ecosystemagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ecosystemagent%3A%20&process=ecosystemagent) |

## What it does

It is the user-facing half of a pair. Its man page says it displays information for ecosystemd, which tracks when apps use certain system functionality. It runs as a launchd agent in the user's session. In one user's log from macOS 26.6.2, it added a notification request as the "Support Ending for Intel-based Apps" notice appeared. Its launchd job also lists Mach services for a Rosetta preference and an unsupported application list.

**History.** Its man page, dated February 6, 2025, says it first appeared in macOS 16. Apple added the Rosetta app notifications in macOS Tahoe 26.4.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ecosystemagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/Ecosystem.framework/Support/ecosystemagent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Notices from ecosystemd, such as the Intel app warning, would probably not appear. (inferred)

## Why it gets busy

- Launching an Intel app under Rosetta can lead it to post a notification, as one report shows with Chrome. ([reported](https://github.com/stavxyz/graftpunk/issues/356))

**Normal or not?** A notification request from this process right after an Intel-based app starts matches a logged case on macOS 26.6.2. An Apple engineer suggests reading its system log entries to learn more. Many are at the debug level, which you must turn on.

## What you can do

- If the Intel notice names an app, install a Universal or Apple silicon version from the App Store or developer, and update its plug-ins and extensions. **Risk:** Older Intel plug-ins may not load; check for updates first. ([documented](https://support.apple.com/en-us/102527))
- In macOS 27 or later, find affected apps in System Settings \> General \> About by clicking Details next to Intel-based Apps. **Risk:** Viewing is harmless, but the list may not show every app and can move an app to the Trash. ([documented](https://support.apple.com/en-us/102527))
- On managed Macs, stop the Intel app message with a restrictions profile that sets allowRosettaUsageAwareness to false. **Risk:** Users get no warning about apps that will stop opening in a future macOS. Track those apps another way. ([reported](https://derflounder.wordpress.com/2026/03/25/disabling-rosetta-awareness-messages-on-macos-tahoe/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyAppBundles`.
- **Entitlements:** 9, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.ecosystem.agent.clear-notifications`, `com.apple.ecosystem.agent.notifications`, `com.apple.ecosystem.agent.rosettapreference`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.ecosystem.daemon.unsupported-apps`, `com.apple.private.ecosystem.notifications`, `com.apple.private.launchservices.canmodifypreferences`, `com.apple.private.seeding.client`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.seeding.client`

</details>

## Management profile keys

- `allowRosettaUsageAwareness`: Controls the notification shown when a user launches an app that uses Rosetta. Apple describes it for macOS 26.4 but does not name this process. ([source](https://support.apple.com/en-us/124963))

## launchd jobs

- `com.apple.ecosystemagent` (agent): `/System/Library/LaunchAgents/com.apple.ecosystemagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS Tahoe 26.4 Beta 4: Rosetta deprecation warning not shown — bug or intended behavior?](https://developer.apple.com/forums/thread/818906) (Apple Developer Forums, 2026-03): An Apple engineer names this process as the one to watch in the log. A user posts related ecosystemd log lines.
2. [Disabling Rosetta awareness messages on macOS Tahoe](https://derflounder.wordpress.com/2026/03/25/disabling-rosetta-awareness-messages-on-macos-tahoe/) (Der Flounder, 2026-03-25): Gives the preference domain, key and a sample profile for the Intel app message, without naming the process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss ecosystemagent

Seen it use too much CPU, or know what is missing here? [Open an issue about ecosystemagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ecosystemagent%3A%20&process=ecosystemagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ecosystemagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ecosystemagent.md)
