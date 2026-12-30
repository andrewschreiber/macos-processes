---
name: "AccountSubscriber"
summary: "Probably manages the Mail, Calendar, Contacts and Exchange accounts that an organization assigns through declarative device management."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/AccountSubscriber.xpc/Contents/MacOS/AccountSubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AccountSubscriber

Probably manages the Mail, Calendar, Contacts and Exchange accounts that an organization assigns through declarative device management.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Device management (MDM), Managed Exchange accounts, Managed Calendar accounts, Managed Contacts accounts |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about AccountSubscriber](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AccountSubscriber%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AccountSubscriber%3A%20&process=AccountSubscriber) |

## What it does

This XPC service in Apple's private RemoteManagement framework has entitlements for a remote management subscriber right and access to all accounts, and links the Accounts, AddressBook and ExchangeWebServices frameworks; no Apple page found names it. Its persona entitlements suggest that it can work with separate user contexts, such as managed and personal data.

**History.** An Apple Community thread from December 2022 discusses it on a Mac; no source found says which macOS version introduced it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.AccountSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/AccountSubscriber.xpc/Contents/MacOS/AccountSubscriber`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Accounts assigned by declarative device management would probably not be added, updated or removed. (inferred)

## What it can reach

- **Entitlements:** 7. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.application-identifier`, `com.apple.private.accounts.allaccounts`, `com.apple.private.managedclient.remotemanagement`, `com.apple.private.personas.propagate`, `com.apple.private.remotemanagement.subscriber`, `com.apple.usermanagerd.persona.background`, `com.apple.usermanagerd.persona.fetch`

</details>

## Management profile keys

- `com.apple.configuration.account.exchange`: Configures an Exchange account on macOS 13 and later; the link to this process is inferred. ([source](https://developer.apple.com/documentation/devicemanagement/accountexchange.md))
- `com.apple.configuration.account.caldav`: Configures a Calendar account on macOS 13 and later; the link to this process is inferred. ([source](https://developer.apple.com/documentation/devicemanagement/accountcaldav.md))
- `com.apple.configuration.account.carddav`: Configures a Contacts account on macOS 13 and later; the link to this process is inferred. ([source](https://developer.apple.com/documentation/devicemanagement/accountcarddav.md))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [ios: a data-driven slim profile: measure which daemons cost a clone's settle and disable the safe ones](https://github.com/auto-mobile-oss/simee/issues/199) (GitHub, 2026-11-28): iOS 27.2 tests, not macOS, list it as a remotemanagementd subscriber and record its CPU time after boot.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss AccountSubscriber

Seen it use too much CPU, or know what is missing here? [Open an issue about AccountSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AccountSubscriber%3A%20&process=AccountSubscriber) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AccountSubscriber%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/accountsubscriber.md)
