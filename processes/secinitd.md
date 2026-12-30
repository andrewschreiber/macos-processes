---
name: "secinitd"
summary: "Sets up the runtime security policy for starting processes, in practice handling App Sandbox setup requests from sandboxed apps."
summary_basis: documented
path: "/usr/libexec/secinitd"
kind: daemon
launchd_labels: ["com.apple.secinitd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# secinitd

Sets up the runtime security policy for starting processes, in practice handling App Sandbox setup requests from sandboxed apps.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | App Sandbox, Launching sandboxed apps, App containers in ~/Library/Containers |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about secinitd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22secinitd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=secinitd%3A%20&process=secinitd) |

## What it does

A third-party analysis says system library code inside the app sends the request and waits for the reply, while secinitd compiles the app's entitlements into sandbox rules. One instance runs as root and another as the logged-in user.

**History.** Its man page is dated November 11, 2013. No source found says which macOS version first included it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.secinitd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/secinitd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 12.2 MB in 3 copies |
| CPU time, idle desktop | 0.01 s in 30 minutes, 7.59 s in the first hour after startup |
| Wakeups, idle desktop | 10 in 30 minutes |
| Started by launchd | 3 times in the first hour |
| Memory, login screen | 4.9 to 5.3 MB in up to 2 copies (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Sandboxed programs can hang before their own code runs, as a developer saw on macOS 27.2.1 when a sandboxed helper got no reply from secinitd. ([reported](https://github.com/danieljustus/symaira-media/issues/15))
- Probably new launches of sandboxed apps in general, because they wait for secinitd during startup. (inferred)

## Why it gets busy

- An app's container is missing at launch, so secinitd regenerates it and compiles its entitlements. This probably adds work. ([reported](https://www.github.com/steven-michaud/HookCase/blob/master/examples-secinit.md))
- An app's container record holds thousands of code signing identities, which made launches very slow for a developer on High Sierra after many test builds. ([reported](https://michelf.ca/blog/2018/slow-load-time-code-sign-sandbox-container/))

**Normal or not?** It normally sits waiting for requests, according to a third-party analysis. One developer with very slow app launches saw a long run of secinitd error -67050 in the log.

## What you can do

- If a sandboxed app crashes at launch in libsystem\_secinit, search the system log for secinitd entries at that moment, which can name the failed container check. **Risk:** None to your data. Some messages may be hidden as private. ([documented](https://developer.apple.com/forums/thread/836638), not rechecked)
- If the crash report says "failed integrity checks for container", back up the app's folder in ~/Library/Containers, then remove its Data folder. One developer reported that this cleared the crash. **Risk:** Removes the app's local documents, settings and other container data. Cause not found, so the crash may return. ([reported](https://developer.apple.com/forums/thread/836638), not rechecked)
- For developers: if launches slow with each build, check the Identity array in the app's Container.plist and turn on code signing for the unit test bundle target. **Risk:** Reported on High Sierra only; container layout may differ on current macOS. ([reported](https://michelf.ca/blog/2018/slow-load-time-code-sign-sandbox-container/))
- For developers: if the log says the message euid does not match the secinitd uid, check which user the sandboxed helper runs as. Apple says App Sandbox is for user programs, not daemons. **Risk:** A daemon without App Sandbox needs another way to limit access. ([documented](https://developer.apple.com/forums/thread/118718), not rechecked)

## What it can reach

- **Entitlements:** 5, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.secinitd`, `com.apple.secinitd.fileoperations`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.containers`

**Other:** `com.apple.private.MobileContainerManager.allowed`, `com.apple.private.MobileContainerManager.proxy`, `com.apple.private.MobileContainerManager.repair`, `com.apple.private.security.appcontainer-authority`

</details>

## Files

- `~/Library/Containers`: One folder of app data for each sandboxed app. ([source](https://www.github.com/steven-michaud/HookCase/blob/master/examples-secinit.md))
- `~/Library/Containers/<bundle ID>/Container.plist`: Lists the app's known code signing identities, as seen on High Sierra; newer versions may differ. ([source](https://michelf.ca/blog/2018/slow-load-time-code-sign-sandbox-container/))

## launchd jobs

- `com.apple.secinitd` (daemon): `/System/Library/LaunchDaemons/com.apple.secinitd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Crash in libsystem\_secinit: failed integrity checks for container](https://developer.apple.com/forums/thread/836638) (Apple Developer Forums, 2026-07): Apple engineer explains the container ownership check and which secinitd log entries to look for.
2. [Sandboxed RAR helper hangs in App Sandbox initialisation on macOS 27.2](https://github.com/danieljustus/symaira-media/issues/15) (GitHub, 2026-12-12): Stack samples and logs of a launch hang on 27.2.1, gone on 27.3, cause unknown.
3. [HookCase examples: the secinit subsystem](https://www.github.com/steven-michaud/HookCase/blob/master/examples-secinit.md) (GitHub): Detailed third-party analysis of how apps and secinitd communicate during sandbox setup.
4. [Slow load time, code signing, and the sandbox container](https://michelf.ca/blog/2018/slow-load-time-code-sign-sandbox-container/) (michelf.ca, 2018-08-31): Traces a 22 second app launch to a bloated container record, with before and after timings.
5. [XPC between sandboxed launchd helper and app](https://developer.apple.com/forums/thread/118718) (Apple Developer Forums, 2019-06): Apple engineer explains the user ID mismatch error and why App Sandbox does not suit daemons.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss secinitd

Seen it use too much CPU, or know what is missing here? [Open an issue about secinitd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=secinitd%3A%20&process=secinitd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22secinitd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/secinitd.md)
