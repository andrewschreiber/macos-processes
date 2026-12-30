---
name: "displaypolicyd"
summary: "Probably applies system rules for displays and GPUs, such as which GPU dual-GPU Macs use. Apple does not document it."
summary_basis: inferred
path: "/usr/libexec/displaypolicyd"
kind: daemon
launchd_labels: ["com.apple.displaypolicyd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# displaypolicyd

Probably applies system rules for displays and GPUs, such as which GPU dual-GPU Macs use. Apple does not document it.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup, restarted under conditions |
| Connected with | Automatic graphics switching on MacBook Pro models with two GPUs |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about displaypolicyd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22displaypolicyd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=displaypolicyd%3A%20&process=displaypolicyd) |

## What it does

This root daemon is started by launchd at load and kept alive. It links Apple's private GPUWrangler framework, and its private entitlements cover GPUWrangler, power assertions on lid close, and dark wake control, which suggests a link to graphics and closed-lid behavior.

**History.** Its first release is not known. A user listed its open files on macOS Mojave in an August 2020 report about Big Sur.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.displaypolicyd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/displaypolicyd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What you can do

- If graphics switching fails on a 2012 MacBook Pro (MacBookPro9,1) running OpenCore Legacy Patcher, use a current build; one affected user said a March 2021 build fixed it. **Risk:** Only for Macs that run macOS through the patcher. It changes how the Mac boots, so back up first. ([reported](https://github.com/dortania/OpenCore-Legacy-Patcher/issues/116))

## What it can reach

- **Entitlements:** 3, among them kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.private.iokit.assertonlidclose`, `com.apple.private.iokit.darkwake-control`

**Other:** `com.apple.private.gpuwrangler`

</details>

## Files

- `/private/var/log/displaypolicy/displaypolicyd.log`: Log file a user saw open on macOS Mojave; not confirmed on current versions. ([source](https://github.com/barrykn/big-sur-micropatcher/issues/25))
- `/private/var/log/displaypolicyd.stdout.log`: Standard output log, seen open on Mojave; not confirmed on current versions. ([source](https://github.com/barrykn/big-sur-micropatcher/issues/25))
- `/var/run/displaypolicyd/state`: State file, seen open on Mojave; contents not described. ([source](https://github.com/barrykn/big-sur-micropatcher/issues/25))

## launchd jobs

- `com.apple.displaypolicyd` (daemon): `/System/Library/LaunchDaemons/com.apple.displaypolicyd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Blocking \`displaypolicyd\` on MacBookPro9,1 to allow GPU Switching](https://github.com/dortania/OpenCore-Legacy-Patcher/issues/116) (GitHub, 2021-03-24): Patcher developers and testers discuss the graphics switching conflict. One tester confirms a later build works.
2. [MacBook Pro Retina mid-2012 : Automatic GPU switching does not work](https://github.com/barrykn/big-sur-micropatcher/issues/25) (GitHub, 2020-08-22): Compares behavior with the daemon stopped and started, and lists its open files on Mojave.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to

## Discuss displaypolicyd

Seen it use too much CPU, or know what is missing here? [Open an issue about displaypolicyd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=displaypolicyd%3A%20&process=displaypolicyd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22displaypolicyd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/displaypolicyd.md)
