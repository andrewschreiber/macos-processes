---
name: "ServicesUIAgent"
summary: "Shows the interface for AppKit services, the actions that apps offer each other through the Services menu."
summary_basis: documented
path: "/System/Library/CoreServices/ServicesUIAgent"
kind: agent
launchd_labels: ["com.apple.ServicesUIAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ServicesUIAgent

Shows the interface for AppKit services, the actions that apps offer each other through the Services menu.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Services menu, Automator Quick Actions, Touch Bar |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ServicesUIAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ServicesUIAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ServicesUIAgent%3A%20&process=ServicesUIAgent) |

## What it does

This launchd agent runs as the logged-in user; Apple's man page says it has no configuration options and users should not run it manually. Its launchd job offers a Touch Bar service and its one entitlement covers Touch Bar workflows, so it probably also helps show workflows there, but it is not the similarly named CoreServicesUIAgent.

**History.** The man page is dated March 22, 2018. In 2021 a MacScripter user reported that the agent did not appear to be present on macOS 10.13.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ServicesUIAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ServicesUIAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The interface of AppKit services may not appear. (inferred)
- Automator actions with scripts that use the Accessibility frameworks may fail; an automation site says this agent executes them. ([inferred](https://www.macosxautomation.com/automator/accessibility.html))

## What you can do

- If an Automator Quick Action that controls another app's interface is refused, an administrator can add /System/Library/CoreServices/ServicesUIAgent to Accessibility in Privacy & Security. The undated source describes an older settings layout. **Risk:** Other workflows that run through the agent may also be able to control apps. ([reported](https://www.macosxautomation.com/automator/accessibility.html))

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.ServicesTouchBarService`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.touchbarserver.workflows`

</details>

## launchd jobs

- `com.apple.ServicesUIAgent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.ServicesUIAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Automator Quick Actions: Assistive Access](https://www.macosxautomation.com/automator/accessibility.html) (macosxautomation.com): Illustrated steps for giving the agent Accessibility access, on a page marked as under construction.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss ServicesUIAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about ServicesUIAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ServicesUIAgent%3A%20&process=ServicesUIAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ServicesUIAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/servicesuiagent.md)
