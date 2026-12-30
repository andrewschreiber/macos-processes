---
name: "ServicesPaymentAngel"
summary: "Supports Apple Media Services payment screens; its man page calls it the \"Apple Media Services payment UI angel.\""
summary_basis: documented
path: "/System/Library/CoreServices/ServicesPaymentAngel.app/Contents/MacOS/ServicesPaymentAngel"
kind: angel
launchd_labels: ["com.apple.ServicesPaymentAngel"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ServicesPaymentAngel

Supports Apple Media Services payment screens; its man page calls it the "Apple Media Services payment UI angel."

| | |
|---|---|
| Kind | angel |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple Media Services payments |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ServicesPaymentAngel](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ServicesPaymentAngel%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ServicesPaymentAngel%3A%20&process=ServicesPaymentAngel) |

## What it does

launchd manages it as an angel, running as the logged-in user in the app sandbox, and it links Apple's AppleMediaServices and JetEngine frameworks. The man page says it takes no arguments and users should not launch it manually; Apple does not say which apps or purchase steps call it.

**History.** First appeared in macOS 27.2, per its man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ServicesPaymentAngel"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ServicesPaymentAngel.app/Contents/MacOS/ServicesPaymentAngel`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably Apple Media Services payment screens; no source says which purchases. (inferred)

## What it can reach

- **Entitlements:** 7, among them credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.ServicesPaymentAngel`, `com.apple.ServicesPaymentAngel.jetpackAssets`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `keychain-access-groups`

**Other:** `com.apple.private.jetpackassetd`, `com.apple.runningboard.assertions.angeltarget`, `com.apple.runningboard.jetengine`, `com.apple.runningboard.trustedtarget`, `com.apple.security.app-sandbox`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.ServicesPaymentAngel` (angel): `/System/Library/LaunchAngels/com.apple.ServicesPaymentAngel.plist`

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

## Discuss ServicesPaymentAngel

Seen it use too much CPU, or know what is missing here? [Open an issue about ServicesPaymentAngel](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ServicesPaymentAngel%3A%20&process=ServicesPaymentAngel) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ServicesPaymentAngel%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/servicespaymentangel.md)
