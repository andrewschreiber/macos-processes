---
name: "attentionawarenessd"
summary: "Coordinates and schedules attention awareness requests from other software. Apple's man page says no more than that."
summary_basis: documented
path: "/usr/libexec/attentionawarenessd"
kind: daemon
launchd_labels: ["com.apple.attentionawarenessd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# attentionawarenessd

Coordinates and schedules attention awareness requests from other software. Apple's man page says no more than that.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about attentionawarenessd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22attentionawarenessd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=attentionawarenessd%3A%20&process=attentionawarenessd) |

## What it does

This root launchd daemon offers the Mach service com.apple.AttentionAwareness, and the man page says users should not launch it manually. Its entitlements to monitor, filter and dispatch input device (HID) events suggest it uses input activity to judge whether someone is at the Mac, but Apple does not say so.

**History.** First appeared in macOS 15, per the man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.attentionawarenessd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/attentionawarenessd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: camera.
- **Entitlements:** 8, among them private user data (1), kernel and hardware (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.AttentionAwareness`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Kernel and hardware:** `com.apple.hid.system.user-access-service`, `com.apple.private.hid.client.admin`, `com.apple.private.hid.client.event-dispatch`, `com.apple.private.hid.client.event-filter`, `com.apple.private.hid.client.event-monitor`

**Other:** `com.apple.accessibility.api`, `com.apple.private.logging.diagnostic`

</details>

## launchd jobs

- `com.apple.attentionawarenessd` (daemon): `/System/Library/LaunchDaemons/com.apple.attentionawarenessd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss attentionawarenessd

Seen it use too much CPU, or know what is missing here? [Open an issue about attentionawarenessd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=attentionawarenessd%3A%20&process=attentionawarenessd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22attentionawarenessd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/attentionawarenessd.md)
