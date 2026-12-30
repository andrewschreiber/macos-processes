---
name: "cupsd"
summary: "The macOS print scheduler accepts jobs, keeps printer queues, and runs the programs that prepare and send each job."
summary_basis: documented
path: "/usr/sbin/cupsd"
kind: daemon
launchd_labels: ["org.cups.cupsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# cupsd

The macOS print scheduler accepts jobs, keeps printer queues, and runs the programs that prepare and send each job.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Printing from any app, System Settings \> Printers & Scanners, Print queues, Printer Sharing |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about cupsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cupsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cupsd%3A%20&process=cupsd) |

## What it does

launchd runs this server part of CUPS as root under the job org.cups.cupsd, using Internet Printing Protocol 2.1. It can start on demand and quit after inactivity, so its presence alone does not mean that something is printing.

**History.** A change in macOS 14.4 affected the ability of PaperCut software to restart CUPS. A security fix in macOS 26.2 gave cupsd a fixed configuration: it ignores cups-files.conf and always uses the strict sandbox, according to an Apple engineer.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/cupsd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`org.cups.cupsd`). With System Integrity Protection on, it stayed off after two restarts. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Printing from apps. (inferred)
- Sharing this Mac's printers. (inferred)
- Adding, changing or deleting printers probably fails, because the cupsd configuration holds the access rules. ([inferred](https://learn.microsoft.com/en-us/universal-print/macos/universal-print-macos-guide-remove-admin-requirement))

## Why it gets busy

- A print job is stuck. Users of older Mac systems saw high CPU use that ended when they deleted it. ([reported](https://web.archive.org/web/20261120110134/https://discussions.apple.com/thread/1407136), not rechecked)
- A job is waiting for a printer that the Mac cannot find. One user reported that deleting pending jobs calmed cupsd down. ([reported](https://forums.macrumors.com/threads/help-cupsd-process-taking-up-all-cpu-power.437234/), not rechecked)

## What you can do

- Open each printer's queue in Printers & Scanners and delete stuck or waiting jobs. **Risk:** Deleted jobs must be printed again. ([reported](https://web.archive.org/web/20261120110134/https://discussions.apple.com/thread/1407136), not rechecked)
- Check /var/log/cups/error\_log for errors. **Risk:** Changes nothing. ([documented](https://www.cups.org/doc/man-cups-files.conf.html))
- As a last resort, Control-click the printer list in System Settings \> Printers & Scanners and choose Reset Printing System. **Risk:** Deletes all printers, completed job information, and printer presets. You must add printers again. ([documented](https://support.apple.com/en-euro/guide/mac-help/mh14001/mac), not rechecked)
- If a print management product stopped working after the macOS 26.2 update, ask its vendor for a version that works in the strict CUPS sandbox. **Risk:** Print tracking or control can stay broken until the vendor updates the product. An Apple engineer saw no configuration workaround. ([reported](https://developer.apple.com/forums/thread/811948))

## What it can reach

- **Entitlements:** none.
- **Listening sockets:** `Listeners`.
- **Network:** In a macOS cupsd.conf published by Microsoft, cupsd listens only on localhost port 631 and the local socket /private/var/run/cupsd. Shared printers are advertised locally through DNS-SD, and jobs for network printers go out through CUPS backends.

## Files

- `/etc/cups/cupsd.conf`: Main configuration: listening addresses, printer sharing, and who may manage printers and jobs. ([source](https://learn.microsoft.com/en-us/universal-print/macos/universal-print-macos-guide-remove-admin-requirement))
- `/etc/cups/cups-files.conf`: Paths, log and sandbox settings. Ignored since macOS 26.2, says an Apple engineer. ([source](https://developer.apple.com/forums/thread/811948))
- `/var/spool/cups`: Default folder for print jobs and other request data. ([source](https://www.cups.org/doc/man-cups-files.conf.html))
- `/var/log/cups/error_log`: Default scheduler error log. ([source](https://www.cups.org/doc/man-cups-files.conf.html))

## Management profile keys

- `com.apple.mcxprinting: UserPrinterList`: Configures a list of printers. Removing the profile does not automatically remove them. ([source](https://developer.apple.com/documentation/devicemanagement/printing.md))
- `com.apple.mcxprinting: DefaultPrinter`: Sets the user's default printer. ([source](https://developer.apple.com/documentation/devicemanagement/printing.md))

## launchd jobs

- `org.cups.cupsd` (daemon): `/System/Library/LaunchDaemons/org.cups.cupsd.plist`

## Security history

- [CVE-2026-39875](https://support.apple.com/en-us/128067), fixed in macOS Tahoe 26.6: A malicious app may be able to gain root privileges. Apple names the component CUPS, not this process.
- [CVE-2026-64701](https://support.apple.com/en-us/128067), fixed in macOS Tahoe 26.6: A malicious app may be able to gain root privileges. Apple names the component CUPS, not this process.
- [CVE-2026-28915](https://support.apple.com/en-us/127115), fixed in macOS Tahoe 26.5: An app may be able to gain root privileges. Apple names the component CUPS, not this process.
- [CVE-2026-28888](https://support.apple.com/en-us/126794), fixed in macOS Tahoe 26.4: An app may be able to gain root privileges. Apple names the component CUPS, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Tahoe 26.2 breaks printing with PaperCut](https://developer.apple.com/forums/thread/811948) (Apple Developer Forums, 2026-01): An Apple engineer explains why cupsd ignores cups-files.conf since macOS 26.2 and what vendors can do.
2. [Allow non-administrator users to install printers on macOS](https://learn.microsoft.com/en-us/universal-print/macos/universal-print-macos-guide-remove-admin-requirement) (Microsoft Learn, 2026-06-04): Shows a full macOS cupsd.conf, including the rule for who may add printers.

## Not known yet

- A supported way to turn it off
- How to tell normal work from a problem

## Discuss cupsd

Seen it use too much CPU, or know what is missing here? [Open an issue about cupsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cupsd%3A%20&process=cupsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cupsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/cupsd.md)
