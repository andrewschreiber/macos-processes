---
name: "webprivacyd"
summary: "Apple launch agent, run as the logged-in user, that updates macOS's web tracking protection lists in the background."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/WebPrivacy.framework/webprivacyd"
kind: agent
launchd_labels: ["com.apple.webprivacyd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# webprivacyd

Apple launch agent, run as the logged-in user, that updates macOS's web tracking protection lists in the background.

macOS 14, 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/webprivacyd)

## Why it gets busy

- A periodic background list update. ([manp.gs](https://manp.gs/mac/8/webprivacyd), documented)

## Is webprivacyd a virus?

The genuine webprivacyd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.webprivacyd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/WebPrivacy.framework/webprivacyd`.

## Can I disable webprivacyd?

- The lists probably stop updating, so newer trackers may be missed. (inferred)

## What does webprivacyd do?

Apple's man page says that it has no configuration options and that users should not run it by hand. It is inside Apple's private WebPrivacy framework, whose list data WebKit, Safari's engine, also uses, as WebKit bug reports show.

**Starts.** On demand.

**Connected with.** Safari tracking protection.

**History.** The man page is dated 14 November 2022; no source found names the first macOS version with the process.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.webprivacyd`.
- **Network:** It probably downloads its lists from Apple. The third-party site Bytetally reports the default address wps.apple.com/v1/getRemoteList, for lists of tracking domains and subnets; no Apple page confirming it was found.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.imcore.imremoteurlconnection`

</details>

## launchd jobs

- `com.apple.webprivacyd` (agent): `/System/Library/LaunchAgents/com.apple.webprivacyd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Bug 260569 - \[iOS 17+, Sonoma\] REGRESSION (267051@main): Safari no longer responds to WebPrivacy list changes](https://bugs.webkit.org/show_bug.cgi?id=260569) (WebKit Bugzilla, 2023-08-22): Shows that Safari is meant to react to WebPrivacy list changes, and records a fixed bug that broke this.
2. [Bug 324589 - Block requests with a WebPrivacy provided content rule list instead of a network process check](https://bugs.webkit.org/show_bug.cgi?id=324589) (WebKit Bugzilla, 2026-09-18): Records a 2026 change in how WebKit blocks requests with WebPrivacy data, without naming the daemon.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about webprivacyd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=webprivacyd%3A%20&process=webprivacyd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22webprivacyd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
