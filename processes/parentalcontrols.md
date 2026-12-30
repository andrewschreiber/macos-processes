---
name: "ParentalControls"
summary: "Probably the per-user helper app for Screen Time and the older Parental Controls, handling windows and requests."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/FamilyControls.framework/Resources/ParentalControls.app/Contents/MacOS/ParentalControls"
kind: agent
launchd_labels: ["com.apple.familycontrols.useragent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ParentalControls

Probably the per-user helper app for Screen Time and the older Parental Controls, handling windows and requests.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/parentalcontrols)

## Is ParentalControls a virus?

The genuine ParentalControls is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.familycontrols.useragent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FamilyControls.framework/Resources/ParentalControls.app/Contents/MacOS/ParentalControls`.

## Can I disable ParentalControls?

**Supported way to turn it off.** System Settings \> Screen Time \> Manage Screen Time \> turn off App & Website Activity. This ends Screen Time tracking, downtime and app limits; no source confirms that it stops this process.

## What does ParentalControls do?

Launchd starts it as an agent from Apple's private FamilyControls framework; it links to AppKit and several Screen Time interface frameworks, and its entitlements cover private Screen Time settings and the asktod service, which suggests a part in permission requests. No Apple description was found, and it is not the same process as parentalcontrolsd.

**Starts.** On demand.

**Connected with.** Screen Time, Parental Controls (older macOS versions).

**History.** Its launchd job, com.apple.familycontrols.useragent, predates Screen Time on the Mac: it appears in a public launchctl listing from February 2016 and a list of macOS 10.15 launch agents.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 7. They show what it may do, not what it does.
- **Mach services:** `com.apple.familycontrols.useragent`.

<details><summary>All 7 entitlements</summary>

**Other**

- `com.apple.askto.responseui.host`
- `com.apple.asktod`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.logind.spi`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.familycontrols.useragent` (agent): `/System/Library/LaunchAgents/com.apple.familycontrols.useragent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ParentalControls](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ParentalControls%3A%20&process=ParentalControls) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ParentalControls%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
