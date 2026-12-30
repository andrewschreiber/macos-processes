---
name: "warmd_agent"
summary: "Per-user helper that, per Apple's Mac OS X 10.6 manual, sends file warming requests to warmd, the startup and login cache daemon."
summary_basis: documented
path: "/usr/libexec/warmd_agent"
kind: agent
launchd_labels: ["com.apple.warmd_agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# warmd\_agent

Per-user helper that, per Apple's Mac OS X 10.6 manual, sends file warming requests to warmd, the startup and login cache daemon.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Startup and login |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about warmd\_agent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22warmd_agent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=warmd_agent%3A%20&process=warmd_agent) |

## What it does

launchd runs it as the logged-in user, not as root. The current manual page, dated 2013, lists no options and says users should not run it manually; its exact work in macOS 27 is not publicly described.

**History.** It was already present in Mac OS X 10.6, whose manual page said it sends file warming requests to warmd. By OS X 10.9 the manual page had been reduced to "general helper tool".

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.warmd_agent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/warmd_agent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 2, among them private user data (1), protected system storage (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.containers`

</details>

## launchd jobs

- `com.apple.warmd_agent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.warmd_agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [man page warmd\_agent section 8 (Mac OS X 10.6)](http://www.manpagez.com/man/8/warmd_agent/osx-10.6.php) (manpagez.com, 2009-09-17): Copy of the older Apple manual page, which states the purpose the current one omits.

## Not known yet

- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss warmd\_agent

Seen it use too much CPU, or know what is missing here? [Open an issue about warmd\_agent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=warmd_agent%3A%20&process=warmd_agent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22warmd_agent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/warmd_agent.md)
