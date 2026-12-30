---
name: "taskgated"
summary: "Decides whether one process may get another's task port, which debuggers need to inspect and control it."
summary_basis: documented
path: "/usr/libexec/taskgated"
kind: daemon
launchd_labels: ["com.apple.taskgated"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# taskgated

Decides whether one process may get another's task port, which debuggers need to inspect and control it.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/taskgated)

## Why it gets busy

- A debugger or other tool asks for another process's task port. ([manpagez.com](https://www.manpagez.com/man/8/taskgated/), documented)

**Normal or not?** It normally starts on demand. An older man page says it can quit when idle and launchd relaunches it as needed.

## What you can do

- If your own app may not attach to other processes, enable Hardened Runtime in Xcode and select Debugging Tool under Runtime Exceptions. The target app also needs Get Task Allow. **Risk:** Get Task Allow lets debuggers attach to the app. Xcode removes it before App Store submission. ([developer.apple.com](https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.security.cs.debugger.md), documented)
- If your own app is killed at launch over its signature, run codesign -d --entitlements - on it, then remove or authorize any restricted entitlement that does not match its provisioning profile. **Risk:** Removing an entitlement disables its feature, and the app must be signed again. ([developer.apple.com](https://developer.apple.com/forums/thread/706427), documented)
- If GDB reports "Unable to find Mach task port", sign the gdb binary with a trusted code signing certificate, per the GNAT guide. **Risk:** Adds a self-signed, always trusted certificate to the System keychain and requires a restart. ([gcc.gnu.org](https://gcc.gnu.org/onlinedocs/gnat_ugn/Codesigning-the-Debugger.html), reported)

## Is taskgated a virus?

The genuine taskgated is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.taskgated"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/taskgated`.

## Can I disable taskgated?

- Debuggers and other tools that need its approval would probably fail to attach to other processes. (inferred)

## What does taskgated do?

When a program calls task\_for\_pid and the kernel's first checks pass, the kernel asks taskgated to decide. The daemon checks an authorization right that depends on the caller's debugger entitlement. For ordinary debuggers that is com.apple.security.cs.debugger, checked against system.privilege.taskport. The name also appears in crash reports as "Taskgated Invalid Signature", when macOS kills a program over a code signing problem.

**Starts.** On demand.

**Connected with.** Xcode debugging, Debuggers such as LLDB and GDB, Administrator password prompt for debugging tools, Crash reports that say "Taskgated Invalid Signature".

**History.** Introduced in Mac OS X 10.5 Leopard. Previously any process could get the task port of another with the same user ID, until some 10.4 updates limited access to the procmod and procview groups. The SecTaskAccess key is deprecated as of macOS 10.14 in favor of the debugger entitlement.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 1, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.taskgated`.

<details><summary>All 1 entitlement</summary>

**Private user data**

- `com.apple.private.tcc.allow`

</details>

## Files

- `/etc/authorization`: Configures the authorization used, according to the man page dated 2009. ([source](https://www.manpagez.com/man/8/taskgated/))
- `/System/Library/LaunchDaemons/com.apple.taskgated`: Startup configuration, according to the man page. ([source](https://www.manpagez.com/man/8/taskgated/))

## launchd jobs

- `com.apple.taskgated` (daemon): `/System/Library/LaunchDaemons/com.apple.taskgated.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Using restricted entitlements in a macOS 26 VM](https://developer.apple.com/forums/thread/787827) (Apple Developer Forums, 2025-06): For VM builders: helper logs from a rejected profile and a workaround that upgrades a macOS 15 VM.
2. [Resolving Code Signing Crashes on Launch](https://developer.apple.com/forums/thread/706427) (Apple Developer Forums, 2022-05-20): An Apple engineer lists signing and entitlement mistakes that get an app killed at launch, with checks.
3. [\[BUG\] macOS kills 3rd+ concurrent Claude Code instance with SIGKILL (Taskgated Invalid Signature)](https://github.com/anthropics/claude-code/issues/28903) (GitHub, 2026-02-26): macOS 26.3 crash report fields for a program killed although codesign called its signature valid. No confirmed cause.
4. [Debugging tool entitlement](https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.security.cs.debugger.md) (Apple Developer Documentation): Apple explains which processes a debugger can access and the 10-hour authorization session for non-root users.
5. [taskgated(8) man page](https://www.manpagez.com/man/8/taskgated/) (manpagez.com): An older man page with history and command options missing from the current one.

## What is missing

A supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about taskgated](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=taskgated%3A%20&process=taskgated) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22taskgated%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
