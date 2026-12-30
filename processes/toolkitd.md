---
name: "toolkitd"
summary: "Indexes system-wide actions, such as App Intents, SiriKit intents and actions bundled with Shortcuts, into the shared ToolKit database."
summary_basis: documented
path: "/usr/libexec/toolkitd"
kind: agent
launchd_labels: ["com.apple.toolkitd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# toolkitd

Indexes system-wide actions, such as App Intents, SiriKit intents and actions bundled with Shortcuts, into the shared ToolKit database.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Shortcuts, App Intents, SiriKit intents |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about toolkitd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22toolkitd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=toolkitd%3A%20&process=toolkitd) |

## What it does

Apple's man page says various clients use the database to discover and run available tools and actions. The process is a per-user, on-demand launchd agent whose entitlements and linked frameworks tie it to Shortcuts, App Intents and Siri intents.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.toolkitd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/toolkitd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The ToolKit database would probably stop updating, so clients that read it may miss new or changed app actions. (inferred)

## Why it gets busy

- An indexing request arrives over XPC and starts a series of indexing steps. (documented)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceAppleEvents`.
- **Entitlements:** 25, among them private user data (1), protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.toolkitd.xpc`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.rootless.storage.shortcuts`

**Network and iCloud:** `com.apple.private.ids.messaging`

**Other:** `com.apple.PerfPowerServices.data-donation`, `com.apple.duet.activityscheduler.allow`, `com.apple.frontboard.launchapplications`, `com.apple.intents.extension.discovery`, `com.apple.intents.uiextension.discovery`, `com.apple.linkd.registry`, `com.apple.linkd.transcript.privileged`, `com.apple.private.appintents.extension-host`, `com.apple.private.appleevents.allowedtosend`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.userprofiles.read`, `com.apple.runningboard.assertions.siri`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.process-state`, `com.apple.security.automation.apple-events`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.shortcuts.toolkitd`

</details>

## Files

- `~/Library/Shortcuts/ToolKit/`: A community page says the ToolKit database is here, in a file matching Tools-prod\*.sqlite. Not confirmed by Apple documentation. ([source](https://skill-search-ten.vercel.app/skills/02cc061b6d852295ec6a3f63befdcf4abe213b7d))

## launchd jobs

- `com.apple.toolkitd` (agent): `/System/Library/LaunchAgents/com.apple.toolkitd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss toolkitd

Seen it use too much CPU, or know what is missing here? [Open an issue about toolkitd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=toolkitd%3A%20&process=toolkitd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22toolkitd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/toolkitd.md)
