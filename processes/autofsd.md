---
name: "autofsd"
summary: "Keeps automounted network folders up to date by running automount at startup and when the network configuration changes."
summary_basis: documented
path: "/usr/libexec/autofsd"
kind: daemon
launchd_labels: ["com.apple.autofsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# autofsd

Keeps automounted network folders up to date by running automount at startup and when the network configuration changes.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Kept running by launchd |
| Connected with | Automounted network shares (autofs), Automount maps in /etc/auto\_master, Automount and mount records in Open Directory |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about autofsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22autofsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=autofsd%3A%20&process=autofsd) |

## What it does

It does not read the map files itself; /usr/sbin/automount does that and sets up the mount points.

**History.** Its man page is dated July 13, 2006.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.autofsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/autofsd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Automount points would probably not update after a network or directory change until someone ran automount by hand. (inferred)

## Why it gets busy

- The network configuration changes. ([documented](https://www.manpagez.com/man/8/autofsd/))
- An Open Directory search node is removed or goes offline or online, or a directory automount record changes. ([documented](https://github.com/apple-oss-distributions/autofs/blob/main/autofsd/autofsd.c))
- A volume is unmounted; automount then runs without flushing the automounter caches. ([documented](https://github.com/apple-oss-distributions/autofs/blob/main/autofsd/autofsd.c))

**Normal or not?** Apple's source shows that short runs of /usr/sbin/automount are expected at startup, after directory or network changes, and after a volume is unmounted.

## What you can do

- If edits to /etc/auto\_master or another map had no effect, run: sudo automount -vc. It applies the maps at once and helps you verify that automount understood them. **Risk:** Clears the automounter cache and tries to unmount shares removed from the configuration. ([documented](https://github.com/seamusdemora/seamusdemora.github.io/blob/master/AutoFS.md))

## What it can reach

- **Entitlements:** none.

## Files

- `/etc/auto_master`: Master map of automounted directories, read by automount. ([source](https://www.manpagez.com/man/8/automount/))
- `/etc/autofs.conf`: Settings for automount and automountd. ([source](https://www.manpagez.com/man/8/automount/))

## launchd jobs

- `com.apple.autofsd` (daemon): `/System/Library/LaunchDaemons/com.apple.autofsd.plist`

## Security history

- [CVE-2026-84568](https://support.apple.com/149035), fixed in macOS Golden Gate 27: An attacker with control of a network directory server may be able to execute arbitrary code with root privileges. Apple names the autofs component, not autofsd. Apple names the component autofs, not this process.
- [CVE-2026-84570](https://support.apple.com/149035), fixed in macOS Golden Gate 27: An app may be able to bypass Gatekeeper checks. Apple names the autofs component, not autofsd. Apple names the component autofs, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Autofs: Automatically Mounting Network File Shares in Mac OS X (Markdown copy)](https://github.com/seamusdemora/seamusdemora.github.io/blob/master/AutoFS.md) (github.com, 2009-06): Apple's 2009 paper on autofs maps, triggers and wildcards. It does not name autofsd.
2. [autofsd.c in Apple's autofs source](https://github.com/apple-oss-distributions/autofs/blob/main/autofsd/autofsd.c) (github.com): Apple's code shows which events trigger a run and which automount options are used.

## Not known yet

- A supported way to turn it off
- What it connects to

## Discuss autofsd

Seen it use too much CPU, or know what is missing here? [Open an issue about autofsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=autofsd%3A%20&process=autofsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22autofsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/autofsd.md)
