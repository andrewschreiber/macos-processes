---
name: "icloudmailagent"
summary: "Probably the background helper that sorts iCloud Mail messages into categories such as Primary, Transactions, Updates and Promotions, and keeps that sorting in sync for Mail."
summary_basis: inferred
path: "/usr/libexec/icloudmailagent"
kind: agent
launchd_labels: ["com.apple.icloudmailagent"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# icloudmailagent

Probably the background helper that sorts iCloud Mail messages into categories such as Primary, Transactions, Updates and Promotions, and keeps that sorting in sync for Mail.

| | |
|---|---|
| Kind | agent |
| Runs as | mobile |
| Starts | On demand |
| Connected with | Mail app, iCloud Mail, Mail categories |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about icloudmailagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22icloudmailagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=icloudmailagent%3A%20&process=icloudmailagent) |

## What it does

This launchd agent has no man page or public description from Apple, so its link to Mail categories is inferred from the frameworks it links: Apple's mail frameworks, MCCKitCategorization\_macOS and icloudMCCKit. Its entitlements also cover Mail's protected storage and Apple accounts.

**History.** Users began to report high CPU use in April 2025, right after macOS 15.4 brought Mail categories to the Mac. No source found says when it first shipped.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.icloudmailagent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/icloudmailagent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Mail's sorting of iCloud messages into categories would probably stop or fall out of date. (inferred)

## Why it gets busy

- Mail is open after an update to macOS 15.4. Several users saw 150 to 500 percent CPU. ([reported](https://www.mactechnews.de/forum/discussion/Seit-MacOS-15-4-hohe-Prozessorlast-von-icloudmailagent-352720.html))
- Mail is open on macOS 15.7.2. A user with a 2018 Mac mini reported about 250 to 300 percent CPU. ([reported](https://communities.apple.com/de/thread/256200421), not rechecked)

**Normal or not?** On macOS 15.4, some users saw the load end by itself, after about half an hour in one case and many hours in others. One user suspected a one-time cleanup after the upgrade (unconfirmed).

## What you can do

- On macOS 15.7.2, update to 15.7.3 or later, which ended the high CPU use for one user in an Apple Community thread. **Risk:** Not a fix announced by Apple; may not cover other causes. ([reported](https://communities.apple.com/de/thread/256200421), not rechecked)
- Keep the Mac awake until the process finishes. One user ran caffeinate sleep 1d, and the load fell to 0 on one MacBook. **Risk:** Can take many hours, with heat, fan noise and battery drain, so stay on power. An older MacBook in the same report needed 53 hours of CPU time. ([reported](https://www.mactechnews.de/forum/discussion/Seit-MacOS-15-4-hohe-Prozessorlast-von-icloudmailagent-352720.html))
- Quit Mail when you do not need it. One user saw CPU use drop to 0 percent at once. **Risk:** No new messages or rules while Mail is closed; the load may return when you open it. ([reported](https://www.mactechnews.de/forum/discussion/Seit-MacOS-15-4-hohe-Prozessorlast-von-icloudmailagent-352720.html))

## What it can reach

- **Entitlements:** 23, among them protected system storage (1), credentials and keys (1), Network and iCloud (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.icloud.mcc`, `com.apple.icloudmailagent.secret.xpc`.
- **Network:** Its launchd job and entitlements show that it uses the Apple Push Notification service, as com.apple.aps.icloud.mcc. It probably also contacts iCloud for category data, but no source lists its server names.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Mail`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.aps-environment`, `com.apple.private.aps-connection-initiate`, `com.apple.private.network.socket-delegate`

**Other:** `EnablePressuredExit`, `EnableTransactions`, `com.apple.application-identifier`, `com.apple.authkit.client.internal`, `com.apple.authkit.client.private`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.pds.clientid`, `com.apple.private.accounts.allaccounts`, `com.apple.private.corespotlight.bundleid`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.email`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.files.home-relative-path.read-only`, `com.apple.trial.client`

</details>

## launchd jobs

- `com.apple.icloudmailagent` (agent): `/System/Library/LaunchAgents/com.apple.icloudmailagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Seit MacOS 15.4 hohe Prozessorlast von icloudmailagent](https://www.mactechnews.de/forum/discussion/Seit-MacOS-15-4-hohe-Prozessorlast-von-icloudmailagent-352720.html) (MacTechNews, 2025-04-03): German thread with tests on several Macs: Safe Mode, no network, categories off, and load duration.
2. [CPU ausgelastet durch icloudmailagent unter Sequoia 15.7.2](https://communities.apple.com/de/thread/256200421) (Apple Community): German thread on high CPU use in 15.7.2, reportedly fixed by 15.7.3.
3. [iCloudmailagent using high CPU usage](https://www.tonymacx86.com/threads/icloudmailagent-using-high-cpu-usage.331948/) (tonymacx86): Hackintosh only: one user says updating the VirtualSMC kext ended the load on 15.4.1.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss icloudmailagent

Seen it use too much CPU, or know what is missing here? [Open an issue about icloudmailagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=icloudmailagent%3A%20&process=icloudmailagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22icloudmailagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/icloudmailagent.md)
