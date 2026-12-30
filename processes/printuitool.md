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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Printing from apps, Printer software from Software Update |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about PrintUITool](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PrintUITool%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PrintUITool%3A%20&process=PrintUITool) |

## What it does

launchd starts it as an agent for the logged-in user, reached through the Mach service com.apple.printuitool.agent; Apple's man page says it is not meant to be run directly. It has private entitlements for authorization services, network credentials and privacy permissions, and links the Kerberos and GSS frameworks, so it probably helps with printers that need a sign-in.

**History.** The man page says it first appeared in macOS 10.4. The page, dated December 2016, still lists a path inside PrintCore.framework. In macOS 27.3 the program is in PrintingPrivate.framework.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.printuitool"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/PrintingPrivate.framework/Versions/A/PrintUITool`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably printing tasks that need privileged access, such as getting printer software from Apple's update server. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 3, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.printuitool.agent`.
- **Network:** The man page says it connects apps to the software update server, but lists no hosts or ports.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.AuthorizationServices`, `com.apple.private.netauth.get-credentials`

</details>

## launchd jobs

- `com.apple.printuitool.agent` (agent): `/System/Library/LaunchAgents/com.apple.printuitool.agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss PrintUITool

Seen it use too much CPU, or know what is missing here? [Open an issue about PrintUITool](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PrintUITool%3A%20&process=PrintUITool) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PrintUITool%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/printuitool.md)
