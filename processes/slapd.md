---
name: "slapd"
summary: "The OpenLDAP server built into macOS, which holds the user and group directory on an Open Directory server."
summary_basis: documented
path: "/usr/libexec/slapd"
kind: daemon
launchd_labels: ["org.openldap.slapd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# slapd

The OpenLDAP server built into macOS, which holds the user and group directory on an Open Directory server.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Open Directory server (master or replica), macOS Server app, LDAP directory service |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about slapd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22slapd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=slapd%3A%20&process=slapd) |

## What it does

launchd starts it as root from the job org.openldap.slapd. In Apple's published source, that job is disabled by default and is kept alive only while /Library/Preferences/com.apple.openldap.plist exists. It served the Open Directory feature of macOS Server, which Apple discontinued on April 21, 2022. Tools such as slapadd, slapcat and slaptest can run from the same binary through its -T option.

**History.** Wikipedia says Open Directory began with Mac OS X Server 10.2 and first used LDAPv3 in 10.3. Apple discontinued macOS Server on April 21, 2022, but macOS 27.3 still includes slapd.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.slapd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/slapd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- On an Open Directory server, LDAP lookups stop, so clients cannot read its users and groups. (inferred)
- Forcing it to quit can lose information or corrupt its database. The OpenLDAP guide says to stop it with an INT signal. ([reported](https://www.openldap.org/doc/admin24/runningslapd.html))

## Why it gets busy

- A corrupt directory database can make it exit at startup repeatedly while launchd restarts it, as logged on Mac OS X Server 10.5. ([reported](https://prestonlee.com/?p=657))

**Normal or not?** Apple's published launchd job is disabled by default, so expect slapd mainly on a directory server. Repeated "Exited with exit code: 1" lines for org.openldap.slapd point to a startup failure.

## What you can do

- Run sudo /usr/libexec/slapd -Tt to test the configuration and see the exact startup error. **Risk:** Only a test; repairs nothing. ([reported](https://prestonlee.com/?p=657))
- On an old macOS Server with a corrupt database, unload the slapd launchd job, run db\_recover on the openldap-data and authdata folders, then reload the job. **Risk:** Directory logins fail while it is stopped. Recovery can fail and require a backup. Steps date from old server versions. ([reported](https://automatica-astro.pages.dev/2016/01/fix-a-broken-open-directory))
- Restore an Open Directory master from an archive with the Server app or slapconfig. **Risk:** You need an archive made earlier. It holds password data and other sensitive information, so protect it. ([documented](https://support.apple.com/ar-bh/guide/server/apdd88a9f25/mac))
- If the Server app cannot remove a broken Open Directory master or replica, close Server, run sudo slapconfig -destroyldapserver, then restart. **Risk:** Deletes all Open Directory data, including users and groups. Recreated users lose access to old data unless accounts were exported first. Make a full backup. ([documented](https://support.apple.com/en-kz/100636))

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Network:** It listens for LDAP connections, on port 389 by default. Apple's published launchd job also opens a local socket at /var/run/ldapi.

<details><summary>All entitlements</summary>

**Other:** `com.apple.security.cs.allow-in-chroot`

</details>

## Files

- `/var/db/openldap/openldap-data/`: The LDAP directory database on older macOS Server versions. ([source](https://prestonlee.com/?p=657))
- `/var/db/openldap/authdata/`: A second database that needs the same recovery on older servers. ([source](https://automatica-astro.pages.dev/2016/01/fix-a-broken-open-directory))
- `/Library/Preferences/com.apple.openldap.plist`: Apple's published launchd job keeps slapd alive only while this file exists. ([source](https://raw.githubusercontent.com/apple-oss-distributions/OpenLDAP/main/AppleExtras/Resources/org.openldap.slapd.plist))

## launchd jobs

- `org.openldap.slapd` (daemon): `/System/Library/LaunchDaemons/org.openldap.slapd.plist`

## Security history

- [CVE-2020-36226](https://support.apple.com/HT212529), fixed in macOS Big Sur 11.4: A remote attacker may be able to cause a denial of service. Apple names the component OpenLDAP, not this process.
- [CVE-2020-12243](https://support.apple.com/en-us/103113), fixed in macOS Catalina 10.15.6: A remote attacker may be able to cause a denial of service. Apple names the component OpenLDAP, not this process.
- [CVE-2019-13057](https://support.apple.com/en-us/103025), fixed in macOS Catalina 10.15.2: Multiple issues in OpenLDAP. Apple names the component OpenLDAP, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Recovering A Corrupt OpenLDAP Database On OSX Server](https://prestonlee.com/?p=657) (prestonlee.com, 2009-07-08): Log lines from a slapd restart loop, the repair, and other recovery routes in the comments.
2. [Fix a broken Open Directory](https://automatica-astro.pages.dev/2016/01/fix-a-broken-open-directory) (Automatica, 2016-01-20): Full commands for repairing both databases or restoring them from a server backup.
3. [org.openldap.slapd.plist](https://raw.githubusercontent.com/apple-oss-distributions/OpenLDAP/main/AppleExtras/Resources/org.openldap.slapd.plist) (Apple open source on GitHub): Launch arguments, file limits and the keep-alive condition.
4. [OpenLDAP Software 2.4 Administrator's Guide: Running slapd](https://www.openldap.org/doc/admin24/runningslapd.html) (OpenLDAP): The project's guide to command options, listening addresses and stopping slapd cleanly, not specific to macOS.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss slapd

Seen it use too much CPU, or know what is missing here? [Open an issue about slapd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=slapd%3A%20&process=slapd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22slapd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/slapd.md)
