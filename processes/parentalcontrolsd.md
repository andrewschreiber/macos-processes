---
name: "parentalcontrolsd"
summary: "Background helper for Parental Controls that manages and tracks restricted user accounts."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/FamilyControls.framework/Resources/parentalcontrolsd"
kind: daemon
launchd_labels: ["com.apple.familycontrols"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# parentalcontrolsd

Background helper for Parental Controls that manages and tracks restricted user accounts.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Parental Controls (older macOS versions), Parental Controls configuration profiles on managed Macs, Restricted user accounts |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about parentalcontrolsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22parentalcontrolsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=parentalcontrolsd%3A%20&process=parentalcontrolsd) |

## What it does

launchd runs it as root under the job com.apple.familycontrols; Apple's man page says it should not be started by hand. It still ships in macOS 27.3 and holds a private entitlement for Safari history.

**History.** Apple says Screen Time, in macOS 10.15 or later, replaces Parental Controls. The daemon's man page is dated October 28, 2016.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.parentalcontrolsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FamilyControls.framework/Resources/parentalcontrolsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.4 MB |
| CPU time, idle desktop | 0.03 s in 30 minutes, 0.12 s in the first hour after startup |
| Wakeups, idle desktop | 14 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the restrictions and tracking for restricted users, which the man page assigns to this process. (inferred)

## Why it gets busy

- Managed Macs with a Security & Privacy or Safari configuration profile, reported by two admins in 2017, one on macOS 10.13. ([reported](https://community.jamf.com/general-discussions-2/parentalcontrolsd-cpu-ram-usage-10854/index3.html))
- A managed com.apple.applicationaccess.new preference containing familyControlsEnabled, even set to false. One admin saw the high CPU use stop when it was not enforced (2016). ([reported](https://community.jamf.com/general-discussions-2/parentalcontrolsd-cpu-ram-usage-10854))
- Memory use that grows over time: admins reported about 6 GB to 39.5 GB on macOS versions up to 10.12.6. ([reported](https://community.jamf.com/general-discussions-2/parentalcontrolsd-cpu-ram-usage-10854/index2.html))
- A guest account on older macOS versions, where Parental Controls was on by default for guests. ([reported](https://www.howtogeek.com/341041/what-is-parentalcontrolsd-and-why-is-it-running-on-my-mac))

## What you can do

- On a managed Mac, replace a bundled Security & Privacy profile with smaller ones that set only what you need. One admin, who set Safari preferences by script instead, reported in 2017 that this helped. **Risk:** Settings from the old profile may lapse until the new ones arrive. Another admin still saw the problem after excluding a Mac from these profiles. ([reported](https://community.jamf.com/general-discussions-2/parentalcontrolsd-cpu-ram-usage-10854/index3.html))
- In Jamf Pro, turn off plug-in collection in Computer Inventory Collection. One admin reported much lower CPU use in 2017. **Risk:** Plug-in data no longer appears in the Jamf inventory. The process kept running. ([reported](https://community.jamf.com/general-discussions-2/parentalcontrolsd-cpu-ram-usage-10854/index2.html))
- On older macOS versions with a Parental Controls pane, select the guest account in Users & Groups and clear "Enable parental controls". **Risk:** Guests are no longer restricted. ([reported](https://www.howtogeek.com/341041/what-is-parentalcontrolsd-and-why-is-it-running-on-my-mac))

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.
- **Mach services:** `com.apple.familycontrols`, `com.apple.familycontrols.authorizer`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.Safari.History`, `com.apple.private.aqua.createSession`, `com.apple.private.logind.spi`

</details>

## Files

- `/Library/Application Support/Apple/ParentalControls`: Folder the process monitors, according to a 2018 article; not confirmed for current macOS versions. ([source](https://www.howtogeek.com/341041/what-is-parentalcontrolsd-and-why-is-it-running-on-my-mac))

## Management profile keys

- `com.apple.familycontrols.timelimits.v2`: Sets Parental Controls time limits, such as daily allowances. Apple's page does not name this daemon. ([source](https://developer.apple.com/documentation/devicemanagement/parentalcontrolstimelimits.md))
- `com.apple.familycontrols.contentfilter`: Sets the Parental Controls web content filter, with allow and deny lists. Apple's page does not name this daemon. ([source](https://developer.apple.com/documentation/devicemanagement/parentalcontrolscontentfilter.md))

## launchd jobs

- `com.apple.familycontrols` (daemon): `/System/Library/LaunchDaemons/com.apple.familycontrols.plist`

## Security history

- [CVE-2025-24259](https://support.apple.com/en-om/122373), fixed in macOS Sequoia 15.4: An app may be able to retrieve Safari bookmarks without an entitlement check. Apple names the component Parental Controls, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [parentalcontrolsd CPU/RAM Usage](https://community.jamf.com/general-discussions-2/parentalcontrolsd-cpu-ram-usage-10854) (Jamf Nation, 2016-04-22): Long admin thread, 2016 to 2019, on profiles, macOS versions and workarounds for high CPU and memory use.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss parentalcontrolsd

Seen it use too much CPU, or know what is missing here? [Open an issue about parentalcontrolsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=parentalcontrolsd%3A%20&process=parentalcontrolsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22parentalcontrolsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/parentalcontrolsd.md)
