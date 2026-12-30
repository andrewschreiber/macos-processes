---
name: "diagnosticd"
summary: "Delivers live messages from the macOS unified logging system to Console and the log stream command."
summary_basis: documented
path: "/usr/libexec/diagnosticd"
kind: daemon
launchd_labels: ["com.apple.diagnosticd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# diagnosticd

Delivers live messages from the macOS unified logging system to Console and the log stream command.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Console app (live streaming), log stream command, Xcode Simulator and Playgrounds |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about diagnosticd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diagnosticd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diagnosticd%3A%20&process=diagnosticd) |

## What it does

Apps and system processes write messages through os\_log. The separate logd daemon handles stored log data, while diagnosticd manages and delivers messages to tools that watch the log live. It runs as root from the launchd job com.apple.diagnosticd.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.diagnosticd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/diagnosticd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Live log viewing in Console and with log stream would probably stop. (inferred)

## Why it gets busy

- Console or log stream is showing live data, which makes diagnosticd and os\_log calls need extra resources such as CPU. (documented)
- An iPhone or watchOS Simulator is running. Users reported heavy CPU use, and one on Xcode 11.2.1 said only shutting down the Simulator stopped it. ([reported](https://developer.apple.com/forums/thread/81939))
- An Xcode Playground is open. Several Xcode 9.3 users saw heavy CPU use from two diagnosticd processes and homed. ([reported](https://developer.apple.com/forums/thread/81939))

**Normal or not?** Apple's man page says to expect extra CPU use while Console or log stream shows live data.

## What you can do

- Stop the live stream in Console, and end any log stream command in Terminal or a script. **Risk:** Live messages stop, also for scripts or tools that read the stream. (inferred)
- If the load began with Xcode, close the Playground and quit Xcode and the Simulator. **Risk:** Running tests and debugging sessions end. ([reported](https://developer.apple.com/forums/thread/81939))
- If the load returns with each Simulator launch, choose Erase All Content and Settings in the Simulator, then quit and reopen it. Two users on Xcode 11.2.1 said this worked. **Risk:** Deletes all apps and data in that simulated device. ([reported](https://developer.apple.com/forums/thread/81939))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicySysAdminFiles`.
- **Entitlements:** 10, among them private user data (1), credentials and keys (1), kernel and hardware (2), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.diagnosticd`.
- **Listening sockets:** `com.apple.diagnosticd.reflect-listener`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `com.apple.keystore.keybag.load`

**Kernel and hardware:** `com.apple.private.kernel.get-kext-info`, `com.apple.private.logging.kernel-info`

**Network and iCloud:** `com.apple.private.network.intcoproc.restricted`, `com.apple.security.network.client`

**Other:** `com.apple.private.logging.diagnostic`, `com.apple.private.persona-proc-info`, `com.apple.private.persona-read-all`, `com.apple.private.set-atm-diagnostic-flag`

</details>

## Files

- `/Library/Preferences/Logging/com.apple.diagnosticd.filter.plist`: Filter file, in a format not found in Apple documentation. One forum user reported that a corrupted copy left only kernel messages in log stream. ([source](https://developer.apple.com/forums/thread/746049))

## launchd jobs

- `com.apple.diagnosticd` (daemon): `/System/Library/LaunchDaemons/com.apple.diagnosticd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Xcode 10.0 diagnosticd high CPU w/iPhone XR Simulator](https://developer.apple.com/forums/thread/108952) (Apple Developer Forums, 2018): A case tied to the simulated iPhone XR, but not the XS or XS Max.
2. [Watch and iPhone Simulator diagnosticd hogging CPU and Memory](https://developer.apple.com/forums/thread/81939) (Apple Developer Forums, 2017): Many user reports from Xcode 9 to 11, with workarounds for Simulator and Playground load.

## Not known yet

- A supported way to turn it off
- What it connects to

## Discuss diagnosticd

Seen it use too much CPU, or know what is missing here? [Open an issue about diagnosticd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diagnosticd%3A%20&process=diagnosticd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diagnosticd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/diagnosticd.md)
