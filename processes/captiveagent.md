---
name: "captiveagent"
summary: "Checks whether a network has a captive portal, the web login page of hotels, cafes and airports, and can log in or out."
summary_basis: documented
path: "/usr/libexec/captiveagent"
kind: daemon
launchd_labels: ["com.apple.captiveagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# captiveagent

Checks whether a network has a captive portal, the web login page of hotels, cafes and airports, and can log in or out.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_captiveagent |
| Starts | On demand |
| Connected with | Public Wi-Fi login pages, Captive Network Assistant login window, Wi-Fi |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about captiveagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22captiveagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=captiveagent%3A%20&process=captiveagent) |

## What it does

It sends HTTP requests to learn whether a web portal stands between the Mac and the internet. Logins and logouts may use HTTPS. launchd runs it as a daemon under its own account, \_captiveagent. One published guide says the login window itself belongs to a separate app, Captive Network Assistant.

**History.** The man page is dated February 16, 2017. One published guide says a configd bundle did this job in earlier macOS versions.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.captiveagent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/captiveagent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- macOS may not recognize a login network or open the login window. ([reported](https://bytetally.app/en/process/captiveagent/))
- If the check is blocked, the network can take longer to become usable. Mullvad says macOS publishes a default route only after the check finishes or times out. ([reported](https://github.com/mullvad/mullvadvpn-app/blob/master/docs/allow-macos-network-check.md))

## Why it gets busy

- The Mac joins a network and macOS checks for a login page. ([reported](https://www.ribbonmac.com/guides/captiveagent-mac))
- It logs in to or out of a portal over HTTPS. (documented)

**Normal or not?** Published observations show short runs around network changes. One author counted 19 on-demand launches by launchd in 29 days on one Mac with macOS 27.0.1.

## What you can do

- If the login page does not appear, allow connections for /usr/libexec/captiveagent in any outbound firewall, such as Little Snitch. **Risk:** It can then contact any host without asking. ([reported](https://spin.atomicobject.com/secure-vpn-little-snitch/))
- Check firewall block lists for the macOS portal check; one user found that a Little Snitch list stopped a portal from loading. **Risk:** Turning off a whole list unblocks its other entries; allow only the portal check if you can. ([reported](https://forums.macrumors.com/threads/absolutely-unable-to-connect-to-a-captive-portal-wifi.2225921), not rechecked)
- If one portal misbehaves, forget that network in System Settings \> Wi-Fi. **Risk:** To use that network later, you must join it again, with its password if it has one. ([reported](https://www.ribbonmac.com/guides/captiveagent-mac))

## What it can reach

- **Entitlements:** 5, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.captiveagent`.
- **Network:** It detects portals over HTTP and may use HTTPS to log in or out. Published guides name captive.apple.com as the test host; Mullvad also lists netcts.cdn-apple.com.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.private.necp.match`, `com.apple.private.sandbox.profile:embedded`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`

</details>

## Management profile keys

- `ProxyCaptiveLoginAllowed`: In the Global HTTP Proxy payload, lets the device bypass the proxy to show a captive network's login page. It does not turn detection off. ([source](https://developer.apple.com/business/documentation/Configuration-Profile-Reference.pdf))

## launchd jobs

- `com.apple.captiveagent` (daemon): `/System/Library/LaunchDaemons/com.apple.captiveagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [What Is captiveagent on Mac? The Captive Portal Daemon](https://www.ribbonmac.com/guides/captiveagent-mac) (ribbonmac.com, 2026-12-13): Launch counts from one Mac on macOS 27.0.1, and the split between daemon and login window.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss captiveagent

Seen it use too much CPU, or know what is missing here? [Open an issue about captiveagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=captiveagent%3A%20&process=captiveagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22captiveagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/captiveagent.md)
