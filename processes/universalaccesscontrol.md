---
name: "UniversalAccessControl"
summary: "Probably shows the Accessibility Shortcuts panel, which toggles features such as color filters. Apple does not document it."
summary_basis: inferred
path: "/System/Library/CoreServices/UniversalAccessControl.app/Contents/MacOS/UniversalAccessControl"
kind: agent
launchd_labels: ["com.apple.universalaccesscontrol"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UniversalAccessControl

Probably shows the Accessibility Shortcuts panel, which toggles features such as color filters. Apple does not document it.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/universalaccesscontrol)

## Is UniversalAccessControl a virus?

The genuine UniversalAccessControl is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.UniversalAccessControl"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/UniversalAccessControl.app/Contents/MacOS/UniversalAccessControl`.

## Can I disable UniversalAccessControl?

- The Accessibility Shortcuts panel would probably not open, judging by the reported link; this is untested on current macOS. (inferred)

## What does UniversalAccessControl do?

This CoreServices app, separate from the more often discussed universalaccessd, is started by launchd as an agent for the logged-in user. An old Apple Community thread, seen only as a search summary, links it to the panel opened with Option-Command-F5, but no source was found that confirms this for current macOS.

**Starts.** On demand.

**Connected with.** Accessibility Shortcuts panel (Option-Command-F5), probable, System Settings \> Accessibility \> Shortcut, probable.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, camera.
- **Entitlements:** 7, among them private user data (1), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.universalaccesscontrol.running`, `com.apple.universalaccesscontrol.startup`.

<details><summary>All 7 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.universalaccess`

**Other**

- `com.apple.private.accessibility.visuals`
- `com.apple.private.admin.writeconfig`
- `com.apple.private.avfoundation.capture.nonstandard-client.allow`
- `com.apple.private.speech.synthesis.custom.voices.allow`
- `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.universalaccesscontrol` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.universalaccesscontrol.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about UniversalAccessControl](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UniversalAccessControl%3A%20&process=UniversalAccessControl) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UniversalAccessControl%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
