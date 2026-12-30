---
name: "PasswordBreachAgent"
summary: "Checks whether saved website passwords have appeared in a known data leak, so macOS can warn you."
summary_basis: documented
path: "/System/Cryptexes/App/usr/libexec/PasswordBreachAgent"
kind: agent
launchd_labels: ["com.apple.Safari.PasswordBreachAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PasswordBreachAgent

Checks whether saved website passwords have appeared in a known data leak, so macOS can warn you.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/passwordbreachagent)

## Why it gets busy

- A regular check of saved passwords. Apple says the device rotates through them at an interval unrelated to how you use them. ([support.apple.com](https://support.apple.com/guide/security/sec78e79fc3b/web), documented)
- Opening Safari, even with compromised password detection turned off, according to one MacRumors user. ([forums.macrumors.com](https://forums.macrumors.com/threads/passwordbreachagent-and-safarilaunchagent.2389182), reported, not rechecked)

**Normal or not?** Seeing it start does not mean something is wrong.

## What you can do

- To stop the checks, open the Passwords app, choose Passwords \> Settings, and deselect Detect Compromised Passwords. **Risk:** You no longer get alerts when a saved password appears in a known leak. ([support.apple.com](https://support.apple.com/guide/passwords/mchl506a0d14), documented)
- If a managed Mac says you do not have permission to use PasswordBreachAgent, check for a configuration profile that restricts applications. Ask the admin to review its allowed apps. **Risk:** Can loosen intentional restrictions. Users on Ventura said adding paths to the allowed list did not stop the messages. ([forums.macrumors.com](https://forums.macrumors.com/threads/passwordbreachagent-and-safarilaunchagent.2389182), reported, not rechecked)

## Is PasswordBreachAgent a virus?

The genuine PasswordBreachAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.Safari.PasswordBreachAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Cryptexes/App/usr/libexec/PasswordBreachAgent`.

## Can I disable PasswordBreachAgent?

- Leak checks of saved passwords, and new compromised password warnings, would probably stop. (inferred)

**Supported way to turn it off.** Passwords app \> Passwords \> Settings \> Detect Compromised Passwords

## What does PasswordBreachAgent do?

This Safari launch agent runs as the logged-in user. It serves the feature Apple calls Password Monitoring, which checks the most common leaked passwords against a curated list on the Mac.

**Starts.** On demand.

**Connected with.** Passwords app, Safari saved passwords, Detect Compromised Passwords, Compromised password warnings.

**History.** The man page is dated December 10, 2020. Users reported the process on macOS Big Sur, inside SafariSupport.bundle. By Ventura it was in the App cryptex, under usr/libexec.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.3 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.24 s in the first hour after startup |
| Wakeups, idle desktop | 53 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 8, among them protected system storage (1), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.Safari.PasswordBreachHelper`.
- **Network:** For passwords not on the local list, it sends Apple's servers a 15-bit prefix of a cryptographic hash and a blinded value. Apple says actual passwords are never shared with it. No source found names the hosts.

<details><summary>All 8 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.Safari`

**Credentials and keys**

- `keychain-access-groups`

**Other**

- `com.apple.application-identifier`
- `com.apple.developer.usernotifications.time-sensitive`
- `com.apple.private.AuthenticationServicesAgent.AutomaticSecurityUpgrade`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `platform-application`

</details>

## launchd jobs

- `com.apple.Safari.PasswordBreachAgent` (agent): `/System/Library/LaunchAgents/com.apple.Safari.PasswordBreachAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Password Monitoring](https://support.apple.com/guide/security/sec78e79fc3b/web) (Apple Platform Security, 2021-02-18): Explains the cryptographic protocol and what Apple's servers can learn, without naming the process.
2. [PasswordBreachAgent and SafariLaunchAgent](https://forums.macrumors.com/threads/passwordbreachagent-and-safarilaunchagent.2389182) (MacRumors Forums): Covers permission pop-ups on Ventura Macs with application restriction profiles, and the Monterey and Ventura paths.
3. [Swift at Apple: Migrating the Password Monitoring service from Java](https://swift.org/blog/swift-at-apple-migrating-the-password-monitoring-service-from-java/) (Swift.org, 2025-06-02): Describes the feature's server side and scale, without naming the process.

## What is missing

Result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about PasswordBreachAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PasswordBreachAgent%3A%20&process=PasswordBreachAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PasswordBreachAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
