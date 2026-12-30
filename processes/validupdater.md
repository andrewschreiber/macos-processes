---
name: "ValidUpdater"
summary: "Updates the certificate revocation database used by trustd, the macOS service that decides whether certificates can be trusted."
summary_basis: documented
path: "/usr/libexec/ValidUpdater"
kind: daemon
launchd_labels: ["com.apple.ValidUpdater"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ValidUpdater

Updates the certificate revocation database used by trustd, the macOS service that decides whether certificates can be trusted.

macOS 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/validupdater)

## Why it gets busy

- Probably when a new revocation update must be written to the database. (inferred)

## Is ValidUpdater a virus?

The genuine ValidUpdater is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ValidUpdater"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ValidUpdater`.

## Can I disable ValidUpdater?

- The revocation database would probably go stale, so checks that rely on it could miss newly revoked certificates. (inferred)

## What does ValidUpdater do?

launchd starts it as a root daemon, not meant to be run by hand per its man page, with entitlements to trustd's private storage. It links Apple's BackgroundSystemTasks framework, so it probably runs as scheduled background tasks; Apple's older source calls the revocation data "Valid" and shows it holds issuing CA hashes and SHA-256 certificate hashes.

**Starts.** On demand.

**Connected with.** Certificate trust checks, Certificate revocation.

**History.** Apple's older source says fetching Valid updates was first enabled in macOS 10.13, scheduled by trustd's own code. The ValidUpdater man page is dated January 29, 2025.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 7.94 s in the first hour after startup |
| Wakeups, idle desktop | 55 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 9, among them protected system storage (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.ValidUpdater`.
- **Network:** Probably valid.apple.com, which Apple's older trustd source names as the update server; a 2021 report saw nsurlsessiond connect to it. No source confirms the host for ValidUpdater itself.

<details><summary>All 9 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.SFAnalytics`
- `com.apple.private.security.storage.trustd`
- `com.apple.private.security.storage.trustd-private`

**Other**

- `application-identifier`
- `com.apple.application-identifier`
- `com.apple.private.cloudtelemetry`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.temporary-exception.files.absolute-path.read-write`

</details>

## Files

- `/private/var/protected/trustd/`: Folder where valid.sqlite3, the revocation database, was reported on macOS 11; not confirmed on macOS 27. ([source](https://lapcatsoftware.com/articles/trustd.html))
- `/Library/Keychains/crls/valid.sqlite3`: Older database location, reported on macOS 10.14 and 10.15. ([source](https://lapcatsoftware.com/articles/trustd.html))

## launchd jobs

- `com.apple.ValidUpdater` (daemon): `/System/Library/LaunchDaemons/com.apple.ValidUpdater.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [iPhone simulator: the certificate service doesn't update its revocation list mid-run (\#848)](https://github.com/itsMattGuenther/Linger/pull/862) (github.com, 2026-11-04): Shows a background revocation update locking trustd's database and stalling certificate checks in an iPhone simulator.
2. [Mac trustd high CPU](https://lapcatsoftware.com/articles/trustd.html) (lapcatsoftware.com, 2021-05-11): Links high trustd CPU use to valid.apple.com and valid.sqlite3, and suggests bad revocation data as the cause.
3. [SecRevocationDb.c](https://raw.githubusercontent.com/darlinghq/darling-security/master/trust/trustd/SecRevocationDb.c) (github.com): Mirror of Apple's older trustd source, with database tables, update server and intervals.
4. [High CPU Use From trustd](https://mjtsai.com/blog/2021/08/24/high-cpu-use-from-trustd) (mjtsai.com, 2021-08-24): Summarizes the 2021 trustd problem, with reader comments on the database location.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about ValidUpdater](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ValidUpdater%3A%20&process=ValidUpdater) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ValidUpdater%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
