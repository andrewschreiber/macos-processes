---
name: "inputanalyticsd"
summary: "Locally collects diagnostics and usage data about user input, such as how input features are used, for opted-in users."
summary_basis: documented
path: "/usr/libexec/inputanalyticsd"
kind: agent
launchd_labels: ["com.apple.inputanalyticsd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# inputanalyticsd

Locally collects diagnostics and usage data about user input, such as how input features are used, for opted-in users.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Analytics & Improvements settings |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about inputanalyticsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22inputanalyticsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=inputanalyticsd%3A%20&process=inputanalyticsd) |

## What it does

This launchd agent runs as the logged-in user; its man page lists no configuration options, says not to run it manually, and points to analyticsd, the general analytics daemon, as related. Apple does not say there which input events or features it covers, or whether typed text is excluded.

**History.** The man page is dated November 8, 2023. No source found says which macOS version introduced the process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.inputanalyticsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/inputanalyticsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Supported way to turn it off.** System Settings \> Privacy & Security \> Analytics & Improvements \> Share Mac Analytics. This is the general switch; the man page mentions an opt-in but does not name it.

## What it can reach

- **Entitlements:** 11, among them credentials and keys (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.inputanalyticsd`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.private.system-keychain`, `keychain-access-groups`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.feedbackd.remote-evaluation`, `com.apple.generativeexperiences.availabilityService`, `com.apple.lsapplicationproxy.deviceidentifierforvendor`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.security.application-groups`

</details>

## Management profile keys

- `allowDiagnosticSubmission (com.apple.applicationaccess)`: If false, the Mac does not automatically submit diagnostic reports to Apple. Apple's text does not mention this process or say local collection stops. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.inputanalyticsd` (agent): `/System/Library/LaunchAgents/com.apple.inputanalyticsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [inputanalyticsd(8)](https://manp.gs/mac/8/inputanalyticsd) (manp.gs, 2023-11-08): Web copy of Apple's man page.

## Not known yet

- Result of removing it
- What stops working without it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss inputanalyticsd

Seen it use too much CPU, or know what is missing here? [Open an issue about inputanalyticsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=inputanalyticsd%3A%20&process=inputanalyticsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22inputanalyticsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/inputanalyticsd.md)
