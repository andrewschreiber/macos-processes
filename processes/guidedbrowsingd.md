---
name: "guidedbrowsingd"
summary: "Brokers requests to start a Guided Browsing session in Safari; Apple's man page does not say what that is."
summary_basis: documented
path: "/System/Cryptexes/App/usr/libexec/guidedbrowsingd"
kind: agent
launchd_labels: ["com.apple.guidedbrowsingd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# guidedbrowsingd

Brokers requests to start a Guided Browsing session in Safari; Apple's man page does not say what that is.

macOS 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/guidedbrowsingd)

## Is guidedbrowsingd a virus?

The genuine guidedbrowsingd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.guidedbrowsingd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Cryptexes/App/usr/libexec/guidedbrowsingd`.

## Can I disable guidedbrowsingd?

- Guided Browsing sessions in Safari probably cannot start. (inferred)

## What does guidedbrowsingd do?

This launch agent runs as the logged-in user, has no configuration options, should not be run manually according to Apple, and is reachable through the Mach service com.apple.guidedbrowsingd. Its entitlements include access to Safari's protected storage and a private permission to create template apps through Launch Services, but no source explains their use.

**Starts.** On demand.

**Connected with.** Safari.

**History.** The macOS 27.3 man page is dated 01/08/2025; no source found says which macOS version introduced the process.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyAppData`.
- **Entitlements:** 9, among them private user data (1), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.guidedbrowsingd`.

<details><summary>All 9 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.Safari`

**Other**

- `com.apple.application-identifier`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.launchservices.allowopenwithanyhandler`
- `com.apple.private.launchservices.templateapp.creation`
- `com.apple.private.security.daemon-container`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## launchd jobs

- `com.apple.guidedbrowsingd` (agent): `/System/Library/LaunchAgents/com.apple.guidedbrowsingd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about guidedbrowsingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=guidedbrowsingd%3A%20&process=guidedbrowsingd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22guidedbrowsingd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
