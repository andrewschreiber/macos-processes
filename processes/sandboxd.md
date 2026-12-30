---
name: "sandboxd"
summary: "Helper daemon for the Sandbox kernel extension that logs sandbox violations and passes privacy approval requests to TCC."
summary_basis: reported
path: "/usr/libexec/sandboxd"
kind: daemon
launchd_labels: ["com.apple.sandboxd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# sandboxd

Helper daemon for the Sandbox kernel extension that logs sandbox violations and passes privacy approval requests to TCC.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| Connected with | App Sandbox, Privacy & Security permission prompts, Protected folders such as Desktop, Documents and Downloads, Sandbox violation messages in Console |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about sandboxd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sandboxd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sandboxd%3A%20&process=sandboxd) |

## What it does

Its violation reports may include a backtrace of the code that tried the denied action. It runs as root and starts when launchd loads its job.

**History.** The man page in macOS 27.3 is still dated July 29, 2008.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.sandboxd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/sandboxd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.58 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Memory, login screen | 2.1 to 2.2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Detailed violation reports would probably be missing from the log, making denied actions harder to diagnose. (inferred)
- Access to protected folders would probably fail or stall when it needs a privacy check, because those requests go through sandboxd. (inferred)

## Why it gets busy

- An app or system process causes many sandbox denials. WebKit developers noted that even harmless ones cost CPU time because sandboxd builds violation reports. ([reported](https://bugs.webkit.org/show_bug.cgi?id=243261))
- MATLAB on macOS Big Sur: several users reported high CPU use by sandboxd or spindump with a slow or frozen MATLAB. ([reported](https://au.mathworks.com/matlabcentral/answers/863575-matlab-and-sandbox-process-peak-cpu-usage-in-macos-big-sur))
- One user saw sandboxd use nearly a full CPU core while Illustrator and Photoshop froze, in June 2022. The cause was not established. ([reported](https://community.adobe.com/questions-652/random-hang-freeze-sandboxd-hogging-my-cpu-95-100-795873))

**Normal or not?** Violation messages alone do not prove a fault, and WebKit developers call some denials common and harmless. A denial that repeats whenever one app misbehaves points to that app.

## What you can do

- In Console, search for type:error, subsystem:com.apple.sandbox.reporting and category:violation, click Start Streaming, then reproduce the problem. Each message names the process and the denied action. **Risk:** Viewing changes nothing, but check messages for file paths and user IDs before sharing. ([documented](https://developer.apple.com/tutorials/data/documentation/security/discovering-and-diagnosing-app-sandbox-violations.md))
- If you develop the app named in the message, add the missing App Sandbox capability, move the work to a separate helper, or remove the code. **Risk:** Each added capability widens what a compromised app can reach. ([documented](https://developer.apple.com/tutorials/data/documentation/security/discovering-and-diagnosing-app-sandbox-violations.md))
- On Big Sur, consider a newer macOS. One MATLAB user no longer saw the problem after moving to Ventura 13.1 with R2022b. **Risk:** Older apps may not run. Another MATLAB user still had freezes on Monterey 12.6.3. ([reported](https://au.mathworks.com/matlabcentral/answers/863575-matlab-and-sandbox-process-peak-cpu-usage-in-macos-big-sur))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 15, among them private user data (5), protected system storage (2), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.sandboxd`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.check-by-audit-token`, `com.apple.private.tcc.manager.compute-designated-requirement`, `com.apple.private.tcc.manager.compute-indirect-object-identity`, `com.apple.private.tcc.override-prompt-policy`

**Protected system storage:** `com.apple.private.security.storage.sandbox`, `com.apple.rootless.storage.sandbox`

**Network and iCloud:** `com.apple.private.security.network-mount-authority`

**Other:** `com.apple.private.rtcreportingd`, `com.apple.private.sandbox.profile:macos`, `com.apple.private.security.appprotection-authority`, `com.apple.private.security.sandbox-trace`, `com.apple.private.security.sandbox-user-authority`, `com.apple.private.stackshot`, `com.apple.private.vfs.open-by-id`

</details>

## launchd jobs

- `com.apple.sandboxd` (daemon): `/System/Library/LaunchDaemons/com.apple.sandboxd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Discovering and diagnosing App Sandbox violations](https://developer.apple.com/tutorials/data/documentation/security/discovering-and-diagnosing-app-sandbox-violations.md) (Apple Developer): Apple's steps for finding and reading violation reports, with a sample.
2. [Privacy: How locations are protected](https://eclecticlight.co/2026/04/20/privacy-how-locations-are-protected/) (The Eclectic Light Company, 2026-04-20): Follows a protected folder request through sandboxd and TCC, with the order of checks.
3. [Matlab and 'sandbox' process Peak CPU Usage in macOS Big Sur](https://au.mathworks.com/matlabcentral/answers/863575-matlab-and-sandbox-process-peak-cpu-usage-in-macos-big-sur) (MATLAB Answers, 2021-06-23): Many MATLAB users compare workarounds with mixed results. Avoid the script that stores a sudo password.
4. [Privacy: protected folders](https://eclecticlight.co/2026/04/07/privacy-protected-folders/) (The Eclectic Light Company, 2026-04-07): Describes folder privacy in macOS Tahoe 26.4 and where sandboxd fits.
5. [TCC and the platform sandbox policy](https://bdash.net.nz/posts/tcc-and-the-platform-sandbox-policy/) (bdash.net.nz, 2024-12-01): Explains how the kernel extension triggers privacy prompts via sandboxd and tccd.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss sandboxd

Seen it use too much CPU, or know what is missing here? [Open an issue about sandboxd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sandboxd%3A%20&process=sandboxd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sandboxd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sandboxd.md)
