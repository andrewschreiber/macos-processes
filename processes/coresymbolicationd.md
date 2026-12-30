---
name: "coresymbolicationd"
summary: "Manages the system cache of debug symbols for OS libraries and other programs, so tools can show readable function names."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CoreSymbolication.framework/coresymbolicationd"
kind: daemon
launchd_labels: ["com.apple.coresymbolicationd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# coresymbolicationd

Manages the system cache of debug symbols for OS libraries and other programs, so tools can show readable function names.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Crash reports, Instruments, symbolscache command, System Data in Storage settings |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about coresymbolicationd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coresymbolicationd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coresymbolicationd%3A%20&process=coresymbolicationd) |

## What it does

Runs as root as part of the private CoreSymbolication framework; an Apple engineer describes it as a system-wide daemon sharing symbol lookups between all processes that need them. Developer reports say ReportCrash asks it for symbols when an app crashes.

**History.** One developer team found a definition for this cache in CacheDelete, which frees purgeable space, on macOS 14.8.9 and 15.7, but none on macOS 26.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.coresymbolicationd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreSymbolication.framework/coresymbolicationd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 1.47 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Tools that share its cache, such as Instruments, would probably have to find symbols again or show addresses without names. (inferred)

## Why it gets busy

- A newly built executable crashes. In one project's tests on macOS 26, each new executable's first crash added about 63 MiB to the cache, and repeat crashes of the same file added nothing. ([reported](https://github.com/oven-sh/bun/pull/49830))
- A test that crashes on purpose runs on every new build. One project's build Mac reached a 168 GB cache in about ten weeks. ([reported](https://github.com/getcmdr/cmdr/issues/2205))
- Tests run on freshly built binaries. One user on a macOS 27.3 beta saw the cache reach 9.4 GB in about 5 hours, with disk write reports for the daemon, and calls the link to xctest a strong hint, not proof. ([reported](https://github.com/adriancmurray/symcache-prune))

**Normal or not?** Run symbolscache status to see the cache size. Steady growth of a gigabyte or more a day was seen on build Macs where new executables kept crashing.

## What you can do

- Check the size first, without root: symbolscache status. **Risk:** None known. It only reports. ([reported](https://github.com/oven-sh/bun/pull/49830))
- Remove cached entries with sudo symbolscache delete, then sudo symbolscache compact. In one project's tests, delete alone left about half of the bytes, which compact removes. **Risk:** The cache regrows when new executables crash. Without root, delete removes only the current user's entries. ([reported](https://github.com/oven-sh/bun/pull/49830))
- Find the executable that keeps crashing in /Library/Logs/DiagnosticReports and stop the crash. One project traced its cache growth to a single test this way. **Risk:** None for the system. A changed test may no longer test what it should. ([reported](https://github.com/getcmdr/cmdr/issues/2205))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.coresymbolicationd`.

## Files

- `/System/Library/Caches/com.apple.coresymbolicationd/data`: The symbol cache. Only root can read the folder, so normal disk tools do not show it. ([source](https://github.com/getcmdr/cmdr/issues/2205))

## launchd jobs

- `com.apple.coresymbolicationd` (daemon), session: System (behind a feature flag): `/System/Library/LaunchDaemons/com.apple.coresymbolicationd.plist`

## Security history

- [CVE-2026-28918](https://support.apple.com/en-ae/127115), fixed in macOS Tahoe 26.5: Parsing a maliciously crafted file may lead to an unexpected app termination. Apple names the component CoreSymbolication, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [ci(macos): remove the symbol cache of coresymbolicationd in the nightly of a bare agent](https://github.com/oven-sh/bun/pull/49830) (GitHub (oven-sh/bun), 2026-12-12): Cache sizes per host, growth per crash, and what each symbolscache command removes.
2. [symcache-prune](https://github.com/adriancmurray/symcache-prune) (GitHub, 2026): Growth figures from a macOS 27.3 beta Mac, listing what the author did not verify.
3. [How do I remove symbols completely from the system?](https://developer.apple.com/forums/thread/652737) (Apple Developer Forums): An Apple engineer explains the shared cache and names symbolscache as the tool to remove its entries.
4. [A test that crashes on purpose fills the disk with macOS's symbol cache, about 16 GB a week on the CI Mac](https://github.com/getcmdr/cmdr/issues/2205) (GitHub (getcmdr/cmdr), 2026-12-22): How one team traced the growth to a single crashing test.
5. [Name the macOS symbol cache in the low disk warning and the disk-full skill](https://github.com/danwright32/claude-config/pull/648) (GitHub, 2026-10-04): Another full disk report, with a 194 GB cache that normal checks could not see.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss coresymbolicationd

Seen it use too much CPU, or know what is missing here? [Open an issue about coresymbolicationd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coresymbolicationd%3A%20&process=coresymbolicationd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coresymbolicationd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/coresymbolicationd.md)
