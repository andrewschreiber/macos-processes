---
name: "CSUserAgent"
summary: "Probably handles saved passwords for encrypted Core Storage volumes; named on the keychain prompt when macOS tries to unlock one."
summary_basis: inferred
path: "/System/Library/CoreServices/CSUserAgent"
kind: agent
launchd_labels: ["com.apple.csuseragent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CSUserAgent

Probably handles saved passwords for encrypted Core Storage volumes; named on the keychain prompt when macOS tries to unlock one.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/csuseragent)

## Why it gets busy

- An encrypted Core Storage drive is connected and macOS looks up its password. ([confusatory.org](https://confusatory.org/post/128349278756/os-x-creating-a-keychain-entry-for-a-full-disk), reported)
- A user logs in while another encrypted volume is still locked. The password message can return at each login. ([github.com](https://github.com/ygini/EFVU), reported)

**Normal or not?** A keychain prompt that names CSUserAgent was reported as expected right after an encrypted Core Storage drive was connected. This report is from 2015.

## Is CSUserAgent a virus?

The genuine CSUserAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CSUserAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/CSUserAgent`.

## Can I disable CSUserAgent?

- Encrypted Core Storage volumes would probably not unlock with a password saved in the login keychain. (inferred)

## What does CSUserAgent do?

This per-user launchd agent offers one Mach service, com.apple.csuseragent, links Apple's Security framework, and has one entitlement, for extracting a password from an authorization. OS X era reports tie it to Core Storage, the volume system before APFS; no source found describes what it does on current macOS.

**Starts.** On demand.

**Connected with.** Encrypted external drives (Core Storage), Login keychain.

**History.** A Jamf forum script from May 2014 already refers to /System/Library/CoreServices/CSUserAgent.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.csuseragent`.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.authorization.extract-password`

</details>

## launchd jobs

- `com.apple.csuseragent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.csuseragent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [OS X: Creating a Keychain Entry for a Full-Disk Encryption Volume's Password](https://confusatory.org/post/128349278756/os-x-creating-a-keychain-entry-for-a-full-disk) (confusatory.org, 2015-09-04): Shows the prompt and how a saved volume password leads to it.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about CSUserAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CSUserAgent%3A%20&process=CSUserAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CSUserAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
