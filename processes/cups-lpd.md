---
name: "cups-lpd"
summary: "Receives print jobs from older computers over the LPD protocol, passes them to CUPS, and reports printer status back."
summary_basis: documented
path: "/usr/libexec/cups/daemon/cups-lpd"
kind: daemon
launchd_labels: ["org.cups.cups-lpd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# cups-lpd

Receives print jobs from older computers over the LPD protocol, passes them to CUPS, and reports printer status back.

macOS 13 to 27 · Not seen running yet · daemon, runs as \_lp

[Web page with charts](https://usesour.com/docs/macos/cups-lpd)

## Why it gets busy

- Many LPD clients or print jobs at once, because each process queries the printing system before every job. ([man7.org](https://man7.org/linux/man-pages/man8/cups-lpd.8.html), documented)
- Reverse DNS lookups, which it normally tries for each client unless started with -n. (documented)

**Normal or not?** One process runs per LPD connection. The man page says standard CUPS does not enable it. If it runs on a Mac that serves no LPD clients, find out who enabled it and which computer connects.

## What you can do

- For large setups, move clients from LPD to the native IPP support in CUPS. **Risk:** LPD-only clients may lose access to the shared printer. ([man7.org](https://man7.org/linux/man-pages/man8/cups-lpd.8.html), documented)
- If LPD jobs print as garbage, check whether the service starts with -o document-format=application/octet-stream, which makes CUPS detect the file type and filter the job. **Risk:** Applies to all print queues. The report that it helped is from Mac OS X 10.2, where the service was set up differently. ([harvey.nu](https://harvey.nu/lpr_on_mac_osx.html), reported)
- To see if the job is loaded, run: sudo launchctl print system/org.cups.cups-lpd **Risk:** None expected; it only reads the job's state. (inferred)

## Is cups-lpd a virus?

The genuine cups-lpd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.cups-lpd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/cups/daemon/cups-lpd`.

## Can I disable cups-lpd?

- Legacy clients cannot print to this Mac or read printer status over LPD. ([man7.org](https://man7.org/linux/man-pages/man8/cups-lpd.8.html), documented)
- Printing from this Mac to its own printers should not depend on it. (inferred)

## What does cups-lpd do?

launchd can start it when a client connects, and it runs as the \_lp user. Apple's man page marks it as deprecated.

**Starts.** On demand.

**Connected with.** Printing from legacy LPD or LPR clients, Shared printers on a Mac, CUPS.

**History.** A user guide shows xinetd starting it on Mac OS X 10.2. PaperCut says Macs have not supported serving printers over LPD since OS X 10.7, but the program and its launchd job are still in macOS 27.3.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Listening sockets:** `Listeners`.
- **Network:** Accepts LPD connections on TCP port 515 and may do reverse DNS lookups on clients. It has no access control, so if enabled, any computer that can reach it can print. The -h option can point it at another CUPS server.

## Files

- `/System/Library/LaunchDaemons/org.cups.cups-lpd.plist`: The launchd job, listed in the man page.

## launchd jobs

- `org.cups.cups-lpd` (daemon): `/System/Library/LaunchDaemons/org.cups.cups-lpd.plist`

## Security history

- [CVE-2026-39875](https://support.apple.com/en-by/128071), fixed in macOS Sequoia 15.7.8: A malicious app may be able to gain root privileges. Apple's entry names CUPS as a whole and does not mention cups-lpd. Apple names the component CUPS, not this process.
- [CVE-2026-64701](https://support.apple.com/en-by/128071), fixed in macOS Sequoia 15.7.8: A malicious app may be able to gain root privileges. Apple's entry names CUPS as a whole and does not mention cups-lpd. Apple names the component CUPS, not this process.
- [CVE-2026-43698](https://support.apple.com/en-by/128071), fixed in macOS Sequoia 15.7.8: An app may be able to gain root privileges. Apple's entry names CUPS as a whole and does not mention cups-lpd. Apple names the component CUPS, not this process.

## Discussion elsewhere

1. [lpr on mac os x: printing from mac os 9](https://harvey.nu/lpr_on_mac_osx.html) (harvey.nu): Shows an old LPD setup on Mac OS X 10.2 and 10.4 and a fix for garbled print jobs.

## What is missing

A supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about cups-lpd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cups-lpd%3A%20&process=cups-lpd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cups-lpd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
