---
name: "notification_proxy"
summary: "Lets a paired remote Mac read and post notify(3) messages between programs here, not Notification Center banners."
summary_basis: documented
path: "/usr/libexec/notification_proxy"
kind: daemon
launchd_labels: ["com.apple.mobile.notification_proxy"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# notification\_proxy

Lets a paired remote Mac read and post notify(3) messages between programs here, not Notification Center banners.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_notification\_proxy |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about notification\_proxy](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22notification_proxy%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=notification_proxy%3A%20&process=notification_proxy) |

## What it does

A trusted Mac, one this Mac has explicitly paired with, can also read and write the 64-bit state value the notify server keeps for a notification name. An untrusted Mac gets no access to state values, even during setup.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.notification_proxy"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/notification_proxy`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- A paired remote Mac probably cannot observe or post notifications here, or read and write their state values, through this service. (inferred)

## Why it gets busy

- A trusted remote Mac requests a connection, so launchd starts the daemon. (documented)

**Normal or not?** Per its man page, it starts when a trusted remote Mac requests a connection; during device setup, an untrusted one can also read and write notifications.

## What it can reach

- **Entitlements:** 1, among them credentials and keys (1). They show what it may do, not what it does.
- **Network:** Serves a remote Mac over RemoteXPC or the lockdown transport, which has no reply channel and so cannot do on-demand reads of a single state value.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.keybag.load`

</details>

## launchd jobs

- `com.apple.mobile.notification_proxy` (daemon): `/System/Library/LaunchDaemons/com.apple.mobile.notification_proxy.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Fixes specific to this process
- Its files on disk

## Discuss notification\_proxy

Seen it use too much CPU, or know what is missing here? [Open an issue about notification\_proxy](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=notification_proxy%3A%20&process=notification_proxy) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22notification_proxy%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/notification_proxy.md)
