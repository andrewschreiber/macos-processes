# How we measured

Every number comes from a virtual machine on an Apple silicon Mac. Your Mac has other hardware, data and settings, so
read the numbers as "this process is small" or "this process is large", not as limits.

| Field | System | How |
|---|---|---|
| Memory, CPU and wakeups on a desktop | macOS 27.3 (26C62), unmodified, 4 CPUs, 8 GB, System Integrity Protection on, logged in, nobody using it | 30 minutes to settle, then 30 minutes untouched. CPU time from `ps` at both ends, wakeups from `top`, memory from `footprint` afterwards. One run |
| Memory at the login screen | macOS 27.3.1 (26C91), nobody logged in, System Integrity Protection and the sealed system volume off | `footprint` after 30 idle minutes, up to four runs with 4 to 8 GB |
| CPU in the minimal image | macOS 27.3.1 (26C91), reduced to about 50 processes | Kernel trace of 15 minutes |
| `launchctl disable` | macOS 27.3 (26C62), sealed system volume on, once with System Integrity Protection off and once with it on | 81 daemons switched off together, then a check of which were loaded after a restart |
| Removal | macOS 27.3 and 27.3.1, headless, System Integrity Protection, the sealed system volume and AMFI enforcement off | launchd files moved away in groups, then a restart and the checks below |

Memory is the physical footprint. If a program runs several times, the copies are added up. Removing a process can free less
than its footprint, because other processes take over shared parts.

"Not running in our test VM" means that we saw no sign of the process in the first hour after startup. It can still run on other
days or for other tasks. "Ran for a short time" means that launchd started it in that hour, and that it was gone at the end.

## Versions, and Macs against VMs

**macOS versions** says in which system the program file exists. We looked into one untouched system of each major version, with
its cryptexes: 13.7.4, 14.8.7, 15.7.7, 26.6.2 and 27.3. Other minor versions can differ. Programs that Apple removed before macOS 27 have no page yet.

**Runs on** says where we saw it run: on four Macs in use (macOS 26.2, 27.0, 27.2.1 and 27.3, all Apple silicon) and in idle
stock VMs (macOS 26.6.2, 27.3 and 27.3.1). A Mac and a VM have the same system files, so not having seen a process proves little.
We therefore write "only" when there is also a reason: launchd starts the process for hardware that the other side does not have.

## What a removal result proves

We removed 140 launchd jobs as one group. With all of them gone, the image started, stayed up, ran signed and unsigned
programs, and passed checks of `sudo`, DNS and TLS. Xcode simulator tests also ran on it.

That does **not** prove that one member can go alone: a program can spin while it waits for a missing partner. It does not prove
that a member is unused either. We therefore never write "safe to remove".

## Switching services off with SIP on does not last

`launchctl disable` accepts Apple's services and lists them as disabled. With System Integrity Protection on, 79 of 81 daemons were
loaded again after a restart. Only `com.apple.netbiosd` and `org.cups.cupsd` stayed off. With it off, 78 of 81 stayed off.
We did not test management profiles, other macOS versions or a real Mac.

This is not our discovery. [mac-os-debloat](https://github.com/OleksandrKrupko/mac-os-debloat#persistence) measured the same on macOS 26.5
and names the cause: with SIP on, launchd ignores the setting at startup, except for services on a short list of Apple's. It was
[reported to Apple](https://openradar.appspot.com/32281471) for macOS 10.12.4.

The removal tests need System Integrity Protection off. Do not do that on a Mac that you use: it removes a protection that matters
more than any of these processes costs.

## Areas in the memory chart

The chart groups the 589 programs that ran in our desktop test by what they are for. An AI model placed each one, from its page. Some fit two areas. The list is in [data/areas.json](https://github.com/andrewschreiber/macos-processes/blob/main/data/areas.json): open an issue if one is in the wrong place.
