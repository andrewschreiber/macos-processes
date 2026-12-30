---
name: "peakpowermanagerd"
summary: "Probably helps manage short peaks in the Mac's power draw and reports power telemetry. Apple does not describe it publicly."
summary_basis: inferred
path: "/usr/libexec/peakpowermanagerd"
kind: daemon
launchd_labels: ["com.apple.peakpowermanagerd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# peakpowermanagerd

Probably helps manage short peaks in the Mac's power draw and reports power telemetry. Apple does not describe it publicly.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup, on a schedule |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about peakpowermanagerd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22peakpowermanagerd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=peakpowermanagerd%3A%20&process=peakpowermanagerd) |

## What it does

This root daemon starts when its launchd job loads, registers a Mach service for telemetry notifications, links the PowerLog framework, and probably passes power data to PerfPowerServices, for which it holds a data donation entitlement. Its IOKit entitlement suggests that it also talks to a hardware driver, but the available facts do not show which one.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.peakpowermanagerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/peakpowermanagerd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What it can reach

- **Entitlements:** 4, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.peakpowermanagerd.telemetry-notification`.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.PerfPowerServices.data-donation`, `com.apple.private.ppm.superclient`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.peakpowermanagerd` (daemon): `/System/Library/LaunchDaemons/com.apple.peakpowermanagerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss peakpowermanagerd

Seen it use too much CPU, or know what is missing here? [Open an issue about peakpowermanagerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=peakpowermanagerd%3A%20&process=peakpowermanagerd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22peakpowermanagerd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/peakpowermanagerd.md)
