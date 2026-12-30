---
name: "commerce"
summary: "Background agent in Apple's private CommerceKit framework that handles purchases and store accounts for the App Store, music and books."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/CommerceKit.framework/Versions/A/Resources/commerce"
kind: agent
launchd_labels: ["com.apple.commerce"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# commerce

Background agent in Apple's private CommerceKit framework that handles purchases and store accounts for the App Store, music and books.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | App Store, App, music and book purchases, Apple Account sign-in for stores |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about commerce](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22commerce%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=commerce%3A%20&process=commerce) |

## What it does

It runs as the logged-in user, answers on the Mach service com.apple.commerce, and has entitlements for Apple accounts, Apple Media Services, push notifications and store cookies. It links LocalAuthentication and AskPermission, which suggests a part in purchase approval; Apple publishes no man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.commerce"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CommerceKit.framework/Versions/A/Resources/commerce`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Purchases in the App Store and Apple's other stores would probably fail. (inferred)

## Why it gets busy

- Opening the App Store causes some activity. ([reported](https://www.howtogeek.com/340724/what-is-the-commerce-process-and-why-is-it-running-on-my-mac/))
- In 2020, a user on macOS 10.15.7 saw commerce busy with accountsd, which exceeded 400% CPU; another reported the same on 10.15.6. No cause was confirmed. ([reported](https://www.insanelymac.com/forum/topic/345285-issues-with-accountsd-and-commerce-services-after-10157-update/))

**Normal or not?** It typically uses little CPU. In the 2020 reports, accountsd stayed very busy and calmed down only while commerce was stopped.

## What you can do

- If accountsd is also very busy, force quit commerce in Activity Monitor and see whether accountsd calms down. This is a test, not a cure. **Risk:** It restarts by itself; one user saw the problem return within minutes. May interrupt a purchase. ([reported](https://www.insanelymac.com/forum/topic/345285-issues-with-accountsd-and-commerce-services-after-10157-update/))
- Remove the Apple Account and other internet accounts, then watch whether the load stops. One user said it had been quiet since. **Risk:** iCloud, mail and other synced data can leave the Mac until you sign in again. Check first that everything has synced. Another user removed only email accounts and saw no change. ([reported](https://www.insanelymac.com/forum/topic/345285-issues-with-accountsd-and-commerce-services-after-10157-update/))

## What it can reach

- **Entitlements:** 15, among them protected system storage (1), credentials and keys (3), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.commerce`.
- **Network:** Probably connects to Apple's store, account and push notification servers, inferred from its entitlements and frameworks. No source found lists its hosts.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.cookies`

**Credentials and keys:** `com.apple.private.LocalAuthentication.CallerName`, `com.apple.private.LocalAuthentication.CallerPID`, `keychain-access-groups`

**Network and iCloud:** `com.apple.private.aps-connection-initiate`

**Other:** `adi-client`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.authkit.client.internal`, `com.apple.private.accounts.allaccounts`, `com.apple.private.adid`, `com.apple.private.applemediaservices`, `com.apple.private.domain-extension`, `com.apple.private.fpsd.client`, `com.apple.private.storedownloadd.customdownloadpath`, `com.apple.security.attestation.access`

</details>

## launchd jobs

- `com.apple.commerce` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.commerce.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Issues with 'accountsd' and 'commerce' Services after 10.15.7 Update](https://www.insanelymac.com/forum/topic/345285-issues-with-accountsd-and-commerce-services-after-10157-update/) (InsanelyMac, 2020-09-27): Three users describe the 2020 load problem and what they tried; at least two used non-Apple computers.

## Not known yet

- A supported way to turn it off
- Its files on disk

## Discuss commerce

Seen it use too much CPU, or know what is missing here? [Open an issue about commerce](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=commerce%3A%20&process=commerce) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22commerce%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/commerce.md)
