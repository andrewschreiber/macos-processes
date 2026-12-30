---
name: "peopled"
summary: "Picks which people to show in the Contacts widget and people suggestions, using contacts, calls and messages."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/People.framework/peopled"
kind: agent
launchd_labels: ["com.apple.peopled"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# peopled

Picks which people to show in the Contacts widget and people suggestions, using contacts, calls and messages.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/peopled)

## Why is peopled using so much CPU?

- A Contacts widget on the desktop, in Notification Center or in Control Center, which users of macOS 26.4 and later linked to nonstop high CPU use. ([macos-tahoe.com](https://macos-tahoe.com/blog/peopled-contactsd-high-cpu-macos-tahoe-contacts-widget-callhistorydb-fix-2026/), reported)
- Repeated refused reads of the call history folder, logged as sandbox denials for CallHistoryDB. The retry loop is the author's inference, not confirmed by Apple. ([macos-tahoe.com](https://macos-tahoe.com/blog/peopled-contactsd-high-cpu-macos-tahoe-contacts-widget-callhistorydb-fix-2026/), reported)
- Changes to the Contacts database, which can cause short bursts. ([onnoah.app](https://onnoah.app/fix/peopled-high-cpu/), reported)
- A contacts account, such as Google, that fails to sync. ([onnoah.app](https://onnoah.app/fix/peopled-high-cpu/), reported)
- A Shortcuts automation that uses the Contacts list, reported by one user on macOS 26.4. ([insanelymac.com](https://www.insanelymac.com/forum/topic/362626-can-someone-tell-me-what-im-looking-at-please), reported)

**Normal or not?** Short bursts after contacts change are reported as normal. Compare total CPU time a minute apart: steady growth plus repeated CallHistoryDB denials in the log points to a loop. Sandbox denials alone also appear on healthy Macs.

## What you can do

- Remove every Contacts widget from the desktop, Notification Center and Control Center, then restart the Mac. Keep the widget gallery closed while checking. **Risk:** You lose the widget. Some users saw the load return after opening the widget gallery. ([macos-tahoe.com](https://macos-tahoe.com/blog/peopled-contactsd-high-cpu-macos-tahoe-contacts-widget-callhistorydb-fix-2026/), reported)
- If a contacts account fails to sync, deselect "Enable this account" for it in Contacts \> Settings \> Accounts. **Risk:** Its contacts leave this Mac while it is off. First confirm recent edits on the provider's website. ([onnoah.app](https://onnoah.app/fix/peopled-high-cpu/), reported)
- If a Shortcuts automation uses your contacts, save a copy, then remove it and see if the load stops. **Risk:** The automation stops working. Only one user reported this fix, calling the problem only temporarily sorted. ([insanelymac.com](https://www.insanelymac.com/forum/topic/362626-can-someone-tell-me-what-im-looking-at-please), reported)

## Is peopled a virus?

The genuine peopled is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.peopled"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/People.framework/peopled`.

## Can I disable peopled?

- The Contacts widget ([macos-tahoe.com](https://macos-tahoe.com/blog/peopled-contactsd-high-cpu-macos-tahoe-contacts-widget-callhistorydb-fix-2026/), reported)
- People suggestions ([macos-tahoe.com](https://macos-tahoe.com/blog/peopled-contactsd-high-cpu-macos-tahoe-contacts-widget-callhistorydb-fix-2026/), reported)

## What does peopled do?

This Apple launch agent in the private People framework runs as the logged-in user and offers the Mach service com.apple.corespotlight.daemon.people; no Apple description was found. One analysis says it does not load at login but wakes on events such as missed calls, messages, Screen Time requests, and contact or calendar changes; its entitlements also cover Find My.

**Starts.** On demand.

**Connected with.** Contacts widget, People suggestions, Contacts, Call history, Screen Time requests.

**History.** Reports of sustained high CPU use began with macOS Tahoe 26.4 in March 2026 and continued on 26.5. A September 2026 article found no mention of it in Apple's release notes for 26.4.1 through 26.6.2.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars.
- **Entitlements:** 52, among them private user data (2), protected system storage (2), credentials and keys (2), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.corespotlight.daemon.people`, `com.apple.people.agent`.

<details><summary>All 52 entitlements</summary>

**Private user data**

- `com.apple.private.contacts`
- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.CallHistory`
- `com.apple.private.security.storage.coreduet_knowledge_store`

**Credentials and keys**

- `com.apple.keystore.absinthe`
- `com.apple.keystore.sik.access`

**Network and iCloud**

- `com.apple.icloud.findmydeviced.access`
- `com.apple.icloud.fmfd.access`
- `com.apple.icloud.searchpartyd.securelocations.access`

**Other**

- `adi-client`
- `com.apple.CallHistory.sync.allow`
- `com.apple.Contacts.database-allow`
- `com.apple.StatusKit.subscribe.types`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.ams.bag`
- `com.apple.application-identifier`
- `com.apple.appprotectiond.read.access`
- `com.apple.authkit.client.internal`
- `com.apple.authkit.client.private`
- `com.apple.chrono.invalidate-timelines`
- `com.apple.chronoservices`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.knowledge`
- `com.apple.findmy.findmylocate.friendshipservice`
- `com.apple.findmy.findmylocate.locationservice`
- `com.apple.findmy.findmylocate.settings`
- `com.apple.imagent`
- `com.apple.itunesstored.private`
- `com.apple.private.CallHistory.read-write`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.appintents.relevant.custom-identifier-allowed`
- `com.apple.private.applemediaservices`
- `com.apple.private.attribution.implicitly-assumed-identity`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.read-only`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.imcore.imdpersistence.data-detection-access`
- `com.apple.private.imcore.imdpersistence.database-access`
- `com.apple.private.imcore.spi.database-access`
- `com.apple.private.screen-time-settings`
- `com.apple.private.screentime-downtime`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.springboard.opensensitiveurl`
- `com.apple.store.ams.bag`
- `fairplay-client`

</details>

## Files

- `~/Library/Application Support/CallHistoryDB`: The Mac's copy of the call history, which peopled reads. If deleted, it refills from the iPhone. ([source](https://macos-tahoe.com/blog/peopled-contactsd-high-cpu-macos-tahoe-contacts-widget-callhistorydb-fix-2026/))
- `/System/Library/Sandbox/Profiles/com.apple.peopled.sb`: The sandbox profile limiting which files and services peopled can reach. ([source](https://macos-tahoe.com/blog/peopled-contactsd-high-cpu-macos-tahoe-contacts-widget-callhistorydb-fix-2026/))

## launchd jobs

- `com.apple.peopled` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.peopled.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [peopled Pinning Your Mac's CPU on macOS Tahoe? It Is Usually the Contacts Widget](https://macos-tahoe.com/blog/peopled-contactsd-high-cpu-macos-tahoe-contacts-widget-callhistorydb-fix-2026/) (macos-tahoe.com, 2026-09-03): Covers launch triggers, the sandbox profile, and dated forum reports with the results of each fix.
2. [Can someone tell me what i'm looking at (please)](https://www.insanelymac.com/forum/topic/362626-can-someone-tell-me-what-im-looking-at-please) (insanelymac.com, 2026-04-09): Has a macOS 26.4 process report and one user's trail to a Shortcuts automation.
3. [peopled High CPU on Mac? Find What It Keeps Retrying](https://onnoah.app/fix/peopled-high-cpu/) (onnoah.app, 2026-09-15): Shows how to tell a burst from a loop, with sample readings from a healthy Mac.
4. [peopled Mac High CPU: Normal Churn or a Stuck Loop?](https://coreguard.app/insights/what-is-peopled-mac/) (coreguard.app, 2026-07-11): Weighs forum reports and counterexamples, and explains why no single cause is proven.

## What is missing

A supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about peopled](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=peopled%3A%20&process=peopled) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22peopled%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
