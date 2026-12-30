---
name: "PrintUITool"
summary: "Performs privileged printing operations that involve a user interface, linking Mac apps, the printing system and Apple's software update server."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/PrintingPrivate.framework/Versions/A/PrintUITool"
kind: agent
launchd_labels: ["com.apple.printuitool.agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PrintUITool

Performs privileged printing operations that involve a user interface, linking Mac apps, the printing system and Apple's software update server.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/printuitool)

## Is PrintUITool a virus?

The genuine PrintUITool is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.printuitool"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/PrintingPrivate.framework/Versions/A/PrintUITool`.

## Can I disable PrintUITool?

- Probably printing tasks that need privileged access, such as getting printer software from Apple's update server. (inferred)

## What does PrintUITool do?

launchd starts it as an agent for the logged-in user, reached through the Mach service com.apple.printuitool.agent; Apple's man page says it is not meant to be run directly. It has private entitlements for authorization services, network credentials and privacy permissions, and links the Kerberos and GSS frameworks, so it probably helps with printers that need a sign-in.

**Starts.** On demand.

**Connected with.** Printing from apps, Printer software from Software Update.

**History.** The man page says it first appeared in macOS 10.4. The page, dated December 2016, still lists a path inside PrintCore.framework. In macOS 27.3 the program is in PrintingPrivate.framework.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 3, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.printuitool.agent`.
- **Network:** The man page says it connects apps to the software update server, but lists no hosts or ports.

<details><summary>All 3 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.private.AuthorizationServices`
- `com.apple.private.netauth.get-credentials`

</details>

## launchd jobs

- `com.apple.printuitool.agent` (agent): `/System/Library/LaunchAgents/com.apple.printuitool.agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about PrintUITool](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PrintUITool%3A%20&process=PrintUITool) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PrintUITool%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
