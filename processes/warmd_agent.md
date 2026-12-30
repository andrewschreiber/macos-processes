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

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/warmd_agent)

## Is warmd\_agent a virus?

The genuine warmd\_agent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.warmd_agent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/warmd_agent`.

## Can I disable warmd\_agent?

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does warmd\_agent do?

launchd runs it as the logged-in user, not as root. The current manual page, dated 2013, lists no options and says users should not run it manually; its exact work in macOS 27 is not publicly described.

**Starts.** On demand.

**Connected with.** Startup and login.

**History.** It was already present in Mac OS X 10.6, whose manual page said it sends file warming requests to warmd. By OS X 10.9 the manual page had been reduced to "general helper tool".

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 2, among them private user data (1), protected system storage (1). They show what it may do, not what it does.

<details><summary>All 2 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.containers`

</details>

## launchd jobs

- `com.apple.warmd_agent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.warmd_agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [man page warmd\_agent section 8 (Mac OS X 10.6)](http://www.manpagez.com/man/8/warmd_agent/osx-10.6.php) (manpagez.com, 2009-09-17): Copy of the older Apple manual page, which states the purpose the current one omits.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about warmd\_agent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=warmd_agent%3A%20&process=warmd_agent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22warmd_agent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
