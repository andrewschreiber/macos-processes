---
name: "pkreporter"
summary: "Takes a weekly inventory of the plug-ins (app extensions) known to macOS and reports their state."
summary_basis: documented
path: "/usr/libexec/pkreporter"
kind: agent
launchd_labels: ["com.apple.pluginkit.pkreporter"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# pkreporter

Takes a weekly inventory of the plug-ins (app extensions) known to macOS and reports their state.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/pkreporter)

## Why it gets busy

- Its scheduled weekly run. (documented)

**Normal or not?** A short weekly appearance fits its design. The Apple binary is /usr/libexec/pkreporter, with signing identifier com.apple.pkreporter.

## Is pkreporter a virus?

The genuine pkreporter is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.pkreporter"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/pkreporter`.

## Can I disable pkreporter?

- The weekly inventory and report would not be made; no source describes any effect a user would see. (inferred)

## What does pkreporter do?

A command-line tool that launchd runs as an agent for the logged-in user, it uses Apple's PlugInKit framework, has a private entitlement for PlugInKit management, and is related to pluginkit(8). Its man page does not say where the report goes or what it contains.

**Starts.** On a schedule.

**Connected with.** App extensions.

**History.** The man page, dated June 22, 2014, says pkreporter first appeared in OS X 10.10.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.private.pluginkit.manager`
- `com.apple.share-services-discovery`

</details>

## launchd jobs

- `com.apple.pluginkit.pkreporter` (agent): `/System/Library/LaunchAgents/com.apple.pluginkit.pkreporter.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about pkreporter](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=pkreporter%3A%20&process=pkreporter) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22pkreporter%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
