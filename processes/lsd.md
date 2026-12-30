---
name: "lsd"
summary: "Runs the Launch Services database of installed apps and the document types and links they can open."
summary_basis: reported
path: "/usr/libexec/lsd"
kind: daemon
launchd_labels: ["com.apple.lsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# lsd

Runs the Launch Services database of installed apps and the document types and links they can open.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Open With menu in the Finder, Default apps for documents and links, Opening documents by double-click, App extensions, App translocation of downloaded apps |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about lsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22lsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=lsd%3A%20&process=lsd) |

## What it does

Apple's man page says only that lsd provides various services for CoreServices frameworks and must not be terminated. One copy runs as root and another runs for the logged-in user. Its Mach service names cover reading and changing the database, opening items and URLs, app extensions, and advertising identifiers. The user copy also registers the app translocation service, and a published macOS 13.3.1 log shows lsd creating the random folder that a quarantined app runs from. It is separate from launchservicesd, which answers queries about running apps.

**History.** The lsd man page is dated August 22, 2012.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.lsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/lsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 9.4 MB in 2 copies |
| CPU time, idle desktop | 0.08 s in 30 minutes, 1.01 s in the first hour after startup |
| Wakeups, idle desktop | 9 in 30 minutes |
| Started by launchd | 2 times in the first hour |
| Memory, login screen | 2.7 to 2.8 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Services for CoreServices frameworks. Apple's man page says lsd must not be terminated. (documented)
- Probably finding the right app for a document or link, and the Open With list. (inferred)
- Probably app translocation for the logged-in user. (inferred)

## Why it gets busy

- App files in a developer build folder. One user found lsd at 100% CPU, apparently creating signatures for apps in Elixir projects. ([reported](https://elixirforum.com/t/macos-usr-libexec-lsd-using-100-cpu/65113))
- A damaged database, which one blog author says makes lsd read and check data repeatedly. ([reported](https://www.logcg.com/en/archives/3382.html))
- Very large database entries. Tenable found in 2019 that entries had no apparent size limit and oversized ones could crash lsd. ([reported](https://ar.tenable.com/security/research/tra-2019-38))

## What you can do

- Run sudo lsof -p PID with lsd's process ID to see its open files. If they belong to a project's build folder, delete that build output. **Risk:** Requires a rebuild. Check that the folder holds only generated files. Based on one user's report. ([reported](https://elixirforum.com/t/macos-usr-libexec-lsd-using-100-cpu/65113))
- To reset the database, run lsregister -delete and restart the Mac right after. The database must then be created again. **Risk:** Destructive: deletes the database file and requires a restart. ([reported](https://eclecticlight.co/2026/08/04/fix-launchservices-problems-with-command-tools/))
- Do not follow older guides that use lsregister -kill. **Risk:** In a Sonoma virtual machine, System Settings could not open its window, and many settings icons were still missing after a restart. ([reported](https://eclecticlight.co/2023/10/11/launchservices-problems-in-sonoma-14-0/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 32, among them private user data (1), protected system storage (3), security controls (1), credentials and keys (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** 13, for example `com.apple.lsd.advertisingidentifiers`, `com.apple.lsd.diagnostics`, `com.apple.lsd.dissemination`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.FileProvider`, `com.apple.private.security.storage.os_eligibility.readonly`, `com.apple.rootless.storage.com.apple.LaunchServices.dv`

**Security controls:** `com.apple.private.amfi.can-check-trust-cache`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.kernel.set-package-extensions`

**Other:** `com.apple.coreservices.lsd`, `com.apple.launchservices.clearadvertisingid`, `com.apple.lsapplicationproxy.deviceidentifierforvendor`, `com.apple.ondemandd.LaunchServices`, `com.apple.private.MobileContainerManager.allowed`, `com.apple.private.apfs.get-graft-info`, `com.apple.private.coreservices.canforcedatabasegc`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.coreservices.canopenactivity`, `com.apple.private.coreservices.canresetserverstore`, `com.apple.private.coreservices.lsd`, `com.apple.private.dmd.policy`, `com.apple.private.launchservices.cansetapplicationstrusted`, `com.apple.private.mobileinstall.allowedSPI`, `com.apple.private.nullfs_allow`, `com.apple.private.security.daemon-container`, `com.apple.private.vfs.allow-low-space-writes`, `com.apple.runningboard.launch_extensions`, `com.apple.security.enterprise-volume-access`, `com.apple.security.system-groups`, `com.apple.usermanagerd.persona.bundlemap.migration`, `com.apple.usermanagerd.persona.fetch`, `com.apple.usermanagerd.persona.fetchbundle`, `com.apple.usermanagerd.persona.observer`, `fairplay-client`

</details>

## Files

- `DARWIN_USER_DIR/com.apple.LaunchServices.dv/com.apple.LaunchServices-<VERSION>-v2.csstore`: The per-user database, in an undocumented Apple format. DARWIN\_USER\_DIR is a per-user folder under /private/var/folders. ([source](https://awesome.ecosyste.ms/projects/github.com%252Fjjtech0130%252Flaunchservices))
- `/private/var/db/lsd/com.apple.lsdschemes.plist`: Named as the lsd identifiers file in an error message in an old Apple Community thread. Not confirmed on current macOS. ([source](https://web.archive.org/web/20261116213119/https://discussions.apple.com/thread/7270354))

## launchd jobs

- `com.apple.lsd` (daemon): `/System/Library/LaunchDaemons/com.apple.lsd.plist`

## Security history

- [CVE-2026-28983](https://support.apple.com/127115), fixed in macOS Tahoe 26.5: A remote attacker may be able to cause a denial of service. Apple names the component LaunchServices, not this process.
- [CVE-2025-24119](https://support.apple.com/en-us/122068), fixed in macOS Sequoia 15.3: An app may be able to execute arbitrary code out of its sandbox or with certain elevated privileges. Apple names the component LaunchServices, not this process.
- [CVE-2025-24094](https://support.apple.com/en-us/122068), fixed in macOS Sequoia 15.3: An app may be able to access user-sensitive data. Apple names the component LaunchServices, not this process.
- [CVE-2025-24115](https://support.apple.com/en-us/122068), fixed in macOS Sequoia 15.3: An app may be able to read files outside of its sandbox. Apple names the component LaunchServices, not this process.
- [CVE-2025-24116](https://support.apple.com/en-us/122068), fixed in macOS Sequoia 15.3: An app may be able to bypass Privacy preferences. Apple names the component LaunchServices, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Fix LaunchServices problems with command tools](https://eclecticlight.co/2026/08/04/fix-launchservices-problems-with-command-tools/) (The Eclectic Light Company, 2026-08-04): Which lsregister and lsappinfo commands still work in Sequoia and Tahoe, and their limits.
2. [TRA-2019-38](https://ar.tenable.com/security/research/tra-2019-38) (Tenable, 2019-08-02): An lsd crash caused by oversized database entries, which Apple disputed as a security issue.
3. [Controlling LaunchServices in macOS Sequoia](https://eclecticlight.co/2025/03/27/controlling-launchservices-in-macos-sequoia/) (The Eclectic Light Company, 2025-03-27): How apps get registered, how to dump the database, and why resetting it is risky.
4. [\[macOS\] Deny mach-lookup access to "com.apple.lsd.mapdb" in sandbox](https://bugs.webkit.org/show_bug.cgi?id=209814) (WebKit Bugzilla, 2020-03-31): WebKit blocking its web content process from one lsd service as hardening.
5. [jjtech0130/launchservices](https://awesome.ecosyste.ms/projects/github.com%252Fjjtech0130%252Flaunchservices) (ecosyste.ms, 2024-11-20): Research notes on the database format and its location for each user.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss lsd

Seen it use too much CPU, or know what is missing here? [Open an issue about lsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=lsd%3A%20&process=lsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22lsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/lsd.md)
