---
name: "SafariLaunchAgent"
summary: "Opens Safari at a given web address on request."
summary_basis: documented
path: "/System/Cryptexes/App/usr/libexec/SafariLaunchAgent"
kind: agent
launchd_labels: ["com.apple.SafariLaunchAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SafariLaunchAgent

Opens Safari at a given web address on request.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/safarilaunchagent)

## Is SafariLaunchAgent a virus?

The genuine SafariLaunchAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.SafariLaunchAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Cryptexes/App/usr/libexec/SafariLaunchAgent`.

## Can I disable SafariLaunchAgent?

- Requests to open Safari at a specific address would probably fail; which apps and features send them is not known. (inferred)

## What does SafariLaunchAgent do?

This launchd agent runs as the logged-in user; its man page says it has no configuration options and should not be run manually. Its Mach service with "push" in the name and its Apple Push Notification service entitlements suggest that some requests may arrive by push, but no Apple text found here confirms that.

**Starts.** On demand.

**Connected with.** Safari.

**History.** The man page is dated February 20, 2017, and a macOS Mojave copy exists. A third-party listing shows an older location in SafariSupport.bundle under /Library/Apple; on macOS 27.3 the file is in the App cryptex.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceAppleEvents`.
- **Entitlements:** 7, among them private user data (1), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.SafariLaunchAgent`, `com.apple.SafariLaunchAgent.push`.

<details><summary>All 7 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Network and iCloud**

- `aps-connection-initiate`
- `com.apple.developer.aps-environment`
- `com.apple.private.aps-connection-initiate`

**Other**

- `com.apple.launchservices.allowedlaunchenvironmentvariables`
- `com.apple.private.appleevents.allowedtosend`
- `com.apple.private.launchservices.allowedtolaunchwithenvironmentvariables`

</details>

## launchd jobs

- `com.apple.SafariLaunchAgent` (agent): `/System/Library/LaunchAgents/com.apple.SafariLaunchAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [What is SafariLaunchAgent on macOS?](https://macosbin.com/bin/safarilaunchagent) (macosbin.com): Quotes the man page description and lists a different file path, inside SafariSupport.bundle.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about SafariLaunchAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafariLaunchAgent%3A%20&process=SafariLaunchAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafariLaunchAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
