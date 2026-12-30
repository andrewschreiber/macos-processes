---
name: "swtransparencyd"
summary: "Verifies software transparency information for Apple Intelligence and other clients, according to its man page."
summary_basis: documented
path: "/usr/libexec/swtransparencyd"
kind: agent
launchd_labels: ["com.apple.swtransparencyd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# swtransparencyd

Verifies software transparency information for Apple Intelligence and other clients, according to its man page.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple Intelligence, Private Cloud Compute |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about swtransparencyd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22swtransparencyd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=swtransparencyd%3A%20&process=swtransparencyd) |

## What it does

Its man page calls it a system daemon, but on this system launchd runs it as an agent for the logged-in user. It links Apple's Transparency and PrivateCloudCompute frameworks, which suggests that it helps check Private Cloud Compute servers, but the Apple pages checked do not say which part of that check it does.

**History.** Its man page is dated January 7, 2025. No source found says which macOS version first included it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.swtransparencyd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/swtransparencyd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.5 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.18 s in the first hour after startup |
| Wakeups, idle desktop | 52 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apple Intelligence requests that need Private Cloud Compute may fail, because the device must first match a server's software to Apple's public transparency log. ([inferred](https://security.apple.com/blog/private-cloud-compute/))

## What it can reach

- **Entitlements:** 12, among them protected system storage (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.swtransparencyd`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.SFAnalytics`, `com.apple.private.security.storage.os_eligibility.readonly`

**Other:** `application-identifier`, `com.apple.TapToRadarKit.service-access`, `com.apple.application-identifier`, `com.apple.private.cloudtelemetry`, `com.apple.private.followup`, `com.apple.private.osanalytics.defaults.allow`, `com.apple.private.security.restricted-application-groups`, `com.apple.privatecloudcompute.serverEnvironment`, `com.apple.security.application-groups`, `com.apple.security.system-groups`

</details>

## launchd jobs

- `com.apple.swtransparencyd` (agent): `/System/Library/LaunchAgents/com.apple.swtransparencyd.plist`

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
- What it connects to
- Its files on disk

## Discuss swtransparencyd

Seen it use too much CPU, or know what is missing here? [Open an issue about swtransparencyd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=swtransparencyd%3A%20&process=swtransparencyd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22swtransparencyd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/swtransparencyd.md)
