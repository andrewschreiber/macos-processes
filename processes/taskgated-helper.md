---
name: "taskgated-helper"
summary: "Helper for taskgated. Its log messages show it checking whether a provisioning profile allows an app's restricted entitlements."
summary_basis: reported
path: "/usr/libexec/taskgated-helper"
kind: daemon
launchd_labels: ["com.apple.taskgated-helper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# taskgated-helper

Helper for taskgated. Its log messages show it checking whether a provisioning profile allows an app's restricted entitlements.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | App launch checks, Provisioning profiles, Restricted entitlements, System extensions and network extensions, Developer ID apps |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about taskgated-helper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22taskgated-helper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=taskgated-helper%3A%20&process=taskgated-helper) |

## What it does

The man page says only that taskgated uses it for various functions and that it should not be run directly. It runs as root, as a launchd daemon with the Mach service com.apple.taskgated.helper. In system logs it writes under the subsystem com.apple.ManagedClient, category ProvisioningProfiles. Typical messages are "Unsatisfied entitlements" and "Disallowing ... because no eligible provisioning profiles found", which appear when macOS blocks an app at launch.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.taskgated-helper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/taskgated-helper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably apps that need a provisioning profile for restricted entitlements would fail to launch, because it could not be checked. (inferred)

## Why it gets busy

**Normal or not?** An error from this process usually concerns the app it names, as in Apple's example of an app whose profile did not authorize a claimed entitlement.

## What you can do

- For developers: check that every restricted entitlement in the app's signature is also in its embedded provisioning profile. **Risk:** Comparing changes nothing. Removing an entitlement turns off its feature and requires signing the app again. ([documented](https://developer.apple.com/tutorials/data/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles.md))
- For developers: wrap a rejected standalone daemon or command-line tool in an app-like bundle with its own provisioning profile. **Risk:** Needs its own App ID and profile, and changes the executable's path. ([documented](https://developer.apple.com/forums/thread/743979))
- For VM builders: if the log says "Provisioning profile does not allow this device", create the VM with macOS 14, then upgrade to macOS 15 to keep the older device ID format. **Risk:** A 2025 workaround that takes an extra install and upgrade. Later macOS versions may behave differently. ([reported](https://developer.apple.com/forums/thread/773051))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 1, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.taskgated.helper`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

</details>

## Files

- `MyApp.app/Contents/embedded.provisionprofile`: Where macOS expects an app's provisioning profile. It belongs to the app. ([source](https://developer.apple.com/tutorials/data/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles.md))

## launchd jobs

- `com.apple.taskgated-helper` (daemon): `/System/Library/LaunchDaemons/com.apple.taskgated-helper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Using restricted entitlements in a macOS 26 VM](https://developer.apple.com/forums/thread/787827) (Apple Developer Forums, 2025-06): Shows the rejection in a new macOS 26 VM. Upgrading an existing macOS 15 VM kept its profiles working.
2. ["Provisioning profile does not allow this device" on Sequoia 15.2 VM](https://developer.apple.com/forums/thread/773051) (Apple Developer Forums, 2025-01): Follows the VM device ID problem over several months, with Apple replies and workarounds.
3. [Taskgated-helper ignores embedded.provisionprofile](https://developer.apple.com/forums/thread/743979) (Apple Developer Forums, 2024-01): Apple engineer explains why a standalone daemon cannot use restricted entitlements and how to package it.
4. [Resolving Code Signing Crashes on Launch](https://developer.apple.com/forums/thread/706427) (Apple Developer Forums, 2022-05-20): Apple support engineer explains diagnosing apps blocked at launch, with a sample log entry from this process.
5. [Developer ID + DNS Proxy system extension: profile mismatch for com.apple.developer.networking.networkextension](https://developer.apple.com/forums/thread/815340) (Apple Developer Forums, 2026-02): An MDM-installed network extension app is blocked at launch. Apple suggests checking its identifier entitlements.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- What it connects to

## Discuss taskgated-helper

Seen it use too much CPU, or know what is missing here? [Open an issue about taskgated-helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=taskgated-helper%3A%20&process=taskgated-helper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22taskgated-helper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/taskgated-helper.md)
