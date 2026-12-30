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

macOS 13 to 27 · Not seen running yet · daemon, runs as \_notification\_proxy

[Web page with charts](https://usesour.com/docs/macos/notification_proxy)

## Why it gets busy

- A trusted remote Mac requests a connection, so launchd starts the daemon. (documented)

**Normal or not?** Per its man page, it starts when a trusted remote Mac requests a connection; during device setup, an untrusted one can also read and write notifications.

## Is notification\_proxy a virus?

The genuine notification\_proxy is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.notification_proxy"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/notification_proxy`.

## Can I disable notification\_proxy?

- A paired remote Mac probably cannot observe or post notifications here, or read and write their state values, through this service. (inferred)

## What does notification\_proxy do?

A trusted Mac, one this Mac has explicitly paired with, can also read and write the 64-bit state value the notify server keeps for a notification name. An untrusted Mac gets no access to state values, even during setup.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1, among them credentials and keys (1). They show what it may do, not what it does.
- **Network:** Serves a remote Mac over RemoteXPC or the lockdown transport, which has no reply channel and so cannot do on-demand reads of a single state value.

<details><summary>All 1 entitlement</summary>

**Credentials and keys**

- `com.apple.keystore.keybag.load`

</details>

## launchd jobs

- `com.apple.mobile.notification_proxy` (daemon): `/System/Library/LaunchDaemons/com.apple.mobile.notification_proxy.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about notification\_proxy](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=notification_proxy%3A%20&process=notification_proxy) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22notification_proxy%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
