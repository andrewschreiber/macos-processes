---
name: "postersyncd"
summary: "Syncs posters and other visual representations of your contacts, according to Apple's man page."
summary_basis: documented
path: "/System/Library/Frameworks/Contacts.framework/Support/postersyncd"
kind: agent
launchd_labels: ["com.apple.contacts.postersyncd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# postersyncd

Syncs posters and other visual representations of your contacts, according to Apple's man page.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Contacts, Contact posters, iCloud |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about postersyncd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22postersyncd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=postersyncd%3A%20&process=postersyncd) |

## What it does

This launchd agent in Apple's Contacts framework runs as the logged-in user and has an address book entitlement; the man page says not to start it by hand. Its service, com.apple.contacts.poster.api, suggests that other system software can request poster data.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.contacts.postersyncd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Contacts.framework/Support/postersyncd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Contact posters and related visuals would probably stop syncing on this Mac. (inferred)

## Why it gets busy

- Probably when changed contact posters or images sync through iCloud. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceLiverpool`.
- **Entitlements:** 19, among them private user data (4), Network and iCloud (8). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.contacts.postersyncd`, `com.apple.contacts.poster.api`.
- **Network:** Its entitlements and push service name point to iCloud (CloudKit) for syncing and Apple Push Notification service, probably to learn about changes. No source lists the exact hosts.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.check-by-audit-token`, `com.apple.private.tcc.manager.get-identity-for-credential`, `com.apple.security.personal-information.addressbook`

**Network and iCloud:** `aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`

**Other:** `com.apple.application-identifier`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.security.ts.tmpdir`, `platform-application`

</details>

## launchd jobs

- `com.apple.contacts.postersyncd` (agent): `/System/Library/LaunchAgents/com.apple.contacts.postersyncd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss postersyncd

Seen it use too much CPU, or know what is missing here? [Open an issue about postersyncd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=postersyncd%3A%20&process=postersyncd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22postersyncd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/postersyncd.md)
