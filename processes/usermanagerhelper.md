---
name: "usermanagerhelper"
summary: "Probably a per-user helper for Apple's user account management that handles the logged-in user's keychain items. Undocumented by Apple."
summary_basis: inferred
path: "/usr/libexec/usermanagerhelper"
kind: agent
launchd_labels: ["com.apple.usermanagerhelper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# usermanagerhelper

Probably a per-user helper for Apple's user account management that handles the logged-in user's keychain items. Undocumented by Apple.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/usermanagerhelper)

## Is usermanagerhelper a virus?

The genuine usermanagerhelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.usermanagerhelper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/usermanagerhelper`.

## What does usermanagerhelper do?

A launchd agent, it runs as the logged-in user, not root, and is reachable through the Mach service com.apple.usermanagerhelper. Its keychain access group entitlement and Security framework link suggest keychain work, but no source found explains its exact task or confirms a link to the usermanagerd daemon.

**Starts.** On demand.

**History.** It dates back to at least macOS 10.15 Catalina, where a public list of launchd services includes its agent; the version that introduced it is not known.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 2, among them security controls (1), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.usermanagerhelper`.

<details><summary>All 2 entitlements</summary>

**Security controls**

- `com.apple.private.amfi.version-restriction`

**Credentials and keys**

- `keychain-access-groups`

</details>

## launchd jobs

- `com.apple.usermanagerhelper` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.usermanagerhelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about usermanagerhelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usermanagerhelper%3A%20&process=usermanagerhelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usermanagerhelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
