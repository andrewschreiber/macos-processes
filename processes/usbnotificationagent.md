---
name: "usbnotificationagent"
summary: "Notifies the active user about problems with connected accessories."
summary_basis: documented
path: "/usr/libexec/usbnotificationagent"
kind: agent
launchd_labels: ["com.apple.usbnotificationagent"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# usbnotificationagent

Notifies the active user about problems with connected accessories.

macOS 26, 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/usbnotificationagent)

## What you can do

- If a suppressed accessory notification no longer appears, run "defaults read com.apple.usbnotificationagent" to see what is stored, then use defaults to modify that domain. **Risk:** Suppressed notifications can appear again. The man page does not name the individual keys, so note the current values before you change them. ([keith.github.io](https://keith.github.io/xcode-man-pages/usbnotificationagent.8.html), documented)

## Is usbnotificationagent a virus?

The genuine usbnotificationagent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.usbnotificationagent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/usbnotificationagent`.

## Can I disable usbnotificationagent?

- Accessory issue notifications would probably not appear. (inferred)

## What does usbnotificationagent do?

This launchd agent runs as the logged-in user, not as root. Its man page does not list which accessory issues it detects or the text of its notifications.

**Starts.** On demand.

**Connected with.** Notifications about connected accessories.

**History.** The man page is dated July 24, 2024. No source found says which macOS version first included the process.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.usernotifications.delegate.com.apple.usbnotificationagent`.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.usernotifications.bundle-identifiers`

</details>

## Files

- `/System/Library/LaunchAgents/com.apple.usbnotificationagent.plist`: The agent's launchd job. ([source](https://keith.github.io/xcode-man-pages/usbnotificationagent.8.html))
- `/System/Library/Sandbox/Profiles/com.apple.usbnotificationagent.sb`: The agent's sandbox profile. ([source](https://keith.github.io/xcode-man-pages/usbnotificationagent.8.html))

## launchd jobs

- `com.apple.usbnotificationagent` (agent): `/System/Library/LaunchAgents/com.apple.usbnotificationagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about usbnotificationagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usbnotificationagent%3A%20&process=usbnotificationagent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usbnotificationagent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
