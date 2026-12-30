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

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/servicesuiagent)

## What you can do

- If an Automator Quick Action that controls another app's interface is refused, an administrator can add /System/Library/CoreServices/ServicesUIAgent to Accessibility in Privacy & Security. The undated source describes an older settings layout. **Risk:** Other workflows that run through the agent may also be able to control apps. ([macosxautomation.com](https://www.macosxautomation.com/automator/accessibility.html), reported)

## Is ServicesUIAgent a virus?

The genuine ServicesUIAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ServicesUIAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ServicesUIAgent`.

## Can I disable ServicesUIAgent?

- The interface of AppKit services may not appear. (inferred)
- Automator actions with scripts that use the Accessibility frameworks may fail; an automation site says this agent executes them. ([macosxautomation.com](https://www.macosxautomation.com/automator/accessibility.html), inferred)

## What does ServicesUIAgent do?

This launchd agent runs as the logged-in user; Apple's man page says it has no configuration options and users should not run it manually. Its launchd job offers a Touch Bar service and its one entitlement covers Touch Bar workflows, so it probably also helps show workflows there, but it is not the similarly named CoreServicesUIAgent.

**Starts.** On demand.

**Connected with.** Services menu, Automator Quick Actions, Touch Bar.

**History.** The man page is dated March 22, 2018. In 2021 a MacScripter user reported that the agent did not appear to be present on macOS 10.13.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.ServicesTouchBarService`.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.touchbarserver.workflows`

</details>

## launchd jobs

- `com.apple.ServicesUIAgent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.ServicesUIAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Automator Quick Actions: Assistive Access](https://www.macosxautomation.com/automator/accessibility.html) (macosxautomation.com): Illustrated steps for giving the agent Accessibility access, on a page marked as under construction.

## What is missing

Why it gets busy, how to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about ServicesUIAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ServicesUIAgent%3A%20&process=ServicesUIAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ServicesUIAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
