---
name: "familynotificationd"
summary: "Probably shows Family Sharing notifications for the logged-in user, on behalf of Apple's private family frameworks."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/FamilyNotification.framework/familynotificationd"
kind: agent
launchd_labels: ["com.apple.familynotificationd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# familynotificationd

Probably shows Family Sharing notifications for the logged-in user, on behalf of Apple's private family frameworks.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Family Sharing, Notifications |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about familynotificationd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22familynotificationd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=familynotificationd%3A%20&process=familynotificationd) |

## What it does

This launchd agent in Apple's private FamilyNotification framework offers one Mach service to other processes and a second as notification delegate for com.apple.familynotifications. It links FamilyCircle and UserNotifications and holds a private Family Circle entitlement; no Apple description was found, so its exact duties are inferred.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.familynotificationd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FamilyNotification.framework/familynotificationd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Family Sharing notifications would probably not appear, or not respond when clicked. (inferred)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.
- **Mach services:** `com.apple.familynotification.agent`, `com.apple.usernotifications.delegate.com.apple.familynotifications`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.familycircle`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.familynotificationd` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.familynotificationd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss familynotificationd

Seen it use too much CPU, or know what is missing here? [Open an issue about familynotificationd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=familynotificationd%3A%20&process=familynotificationd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22familynotificationd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/familynotificationd.md)
