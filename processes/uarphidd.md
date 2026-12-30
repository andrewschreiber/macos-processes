---
name: "uarphidd"
summary: "Manages Apple's UARP system for HID accessories, a class that includes keyboards, mice and trackpads."
summary_basis: documented
path: "/usr/libexec/uarphidd"
kind: daemon
launchd_labels: ["com.apple.uarphidd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# uarphidd

Manages Apple's UARP system for HID accessories, a class that includes keyboards, mice and trackpads.

macOS 26, 27 · Not seen running yet · daemon, runs as \_accessoryupdater

[Web page with charts](https://usesour.com/docs/macos/uarphidd)

## Is uarphidd a virus?

The genuine uarphidd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.uarphidd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/uarphidd`.

## Can I disable uarphidd?

- Probably firmware updates for some HID accessories. No source found describes the effect. (inferred)

**`launchctl disable`** (`com.apple.uarphidd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does uarphidd do?

launchd runs it as a daemon under the \_accessoryupdater account, not as root. That account, the UARPKit framework and its UARP transport entitlement suggest that it helps deliver accessory firmware updates, but Apple's man page does not confirm that or say which accessories it handles.

**Starts.** On demand.

**History.** The macOS 27.3 man page is dated August 15, 2024; no source found says which macOS version first included the process.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events.
- **Entitlements:** 10, among them private user data (1), kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All 10 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Kernel and hardware**

- `com.apple.hid.manager.user-access-privileged`
- `com.apple.security.iokit-user-client-class`

**Other**

- `application-identifier`
- `com.apple.application-identifier`
- `com.apple.private.xpc.launchd.per-user-lookup`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.uarp`
- `com.apple.uarp.endpoint.transport`

</details>

## launchd jobs

- `com.apple.uarphidd` (daemon): `/System/Library/LaunchDaemons/com.apple.uarphidd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about uarphidd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=uarphidd%3A%20&process=uarphidd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22uarphidd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
