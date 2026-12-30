---
name: "master"
summary: "Runs Postfix, the mail server built into macOS, and starts its helpers to queue, send and deliver mail when needed."
summary_basis: documented
path: "/usr/libexec/postfix/master"
kind: daemon
launchd_labels: ["com.apple.postfix.master"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# master

Runs Postfix, the mail server built into macOS, and starts its helpers to queue, send and deliver mail when needed.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Mail sent from Terminal or scripts, Local system mail to user accounts, Postfix mail server |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about master](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22master%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=master%3A%20&process=master) |

## What it does

Its settings file master.cf controls which Postfix daemons it may start. Apple Developer Technical Support calls the built-in Postfix an implementation detail and advises people who ship a mail server to embed their own copy.

**History.** macOS High Sierra 10.13 updated Postfix to 3.2.2, and a user reported the same version in macOS 12.5.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.master"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/postfix/master`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Mail that command line tools or scripts hand to the built-in Postfix stays queued and unprocessed. ([reported](https://talk.tidbits.com/t/why-is-postfix-running-on-my-mac/19704))

## Why it gets busy

- launchd starts master when a file is waiting in the maildrop folder. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/postfix/main/Postfix.LaunchDaemons/com.apple.postfix.master.plist))
- Stale files in the maildrop folder make master exit and restart repeatedly. One macOS 12 user found four empty files from the year before. ([reported](https://talk.tidbits.com/t/why-is-postfix-running-on-my-mac/19704))

**Normal or not?** A short run fits Apple's published launchd job, which passes "-e 60" to make master exit after 60 seconds. If it keeps coming back, files may be stuck in the maildrop folder.

## What you can do

- If master keeps returning, run mailq and look in /var/spool/postfix/maildrop for old or empty files. One user removed four empty files, relaunched his own mail server, and the Postfix processes stopped. **Risk:** Deleting a file can lose an unsent message. ([reported](https://talk.tidbits.com/t/why-is-postfix-running-on-my-mac/19704))
- If you run your own mail server, use: sudo launchctl disable system/com.apple.postfix.master. A Sequoia user reported that this, together with disabling com.apple.postfix.newaliases, solved it. **Risk:** Mail handed to the built-in Postfix stays queued. Another guide says the job still starts at the next boot, so check after a restart. ([reported](https://developer.apple.com/forums/thread/816382?answerId=877047022))
- To keep Postfix running all the time, create your own job in /Library/LaunchDaemons with a different label and without the "-e 60" arguments. **Risk:** Apple says built-in services can change incompatibly. ([reported](https://brianreiter.org/2020/06/24/postfix-macos/))

## What it can reach

- **Entitlements:** none.
- **Network:** Its services can send and receive mail over the network. A Mojave user reported that Apple's copy held ports 25 and 587 for about 60 seconds at boot, blocking a second mail server.

## Files

- `/etc/postfix/main.cf`: Postfix settings file, where the guide adds its own directives at the end. ([source](https://nohair-github.github.io/postfix/postfix_on_macos_2.html))
- `/var/spool/postfix/maildrop`: Folder for new outgoing mail. ([source](https://raw.githubusercontent.com/apple-oss-distributions/postfix/main/Postfix.LaunchDaemons/com.apple.postfix.master.plist))
- `/System/Library/LaunchDaemons/com.apple.postfix.master.plist`: Apple's launchd job, on the read-only system volume. ([source](https://nohair-github.github.io/postfix/postfix_on_macos_2.html))

## launchd jobs

- `com.apple.postfix.master` (daemon): `/System/Library/LaunchDaemons/com.apple.postfix.master.plist`

## Security history

- [CVE-2017-10140](https://support.apple.com/en-gb/103806), fixed in macOS High Sierra 10.13: Multiple issues in Postfix. Apple names the component Postfix, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [How to modify the launchctl config to start Postfix?](https://developer.apple.com/forums/thread/816382?answerId=877047022) (Apple Developer Forums, 2026-02): Apple's position on the built-in Postfix, plus a Sequoia user's complete replacement launchd job.
2. [Why is postfix running on my Mac?](https://talk.tidbits.com/t/why-is-postfix-running-on-my-mac/19704) (TidBITS Talk, 2022-08-09): Traces repeating Postfix launches on macOS 12 to leftover maildrop files and explains both launchd jobs.
3. [Postfix on macos - 2](https://nohair-github.github.io/postfix/postfix_on_macos_2.html) (nohair-github.github.io, 2022-04-20): Deprecated guide to a separate configuration folder and custom job on macOS 11 and 12, with boot scripts marked incorrect.
4. [Fix for postfix not launching reliably at boot time](https://lists.macports.org/pipermail/macports-users/2020-November/049031.html) (MacPorts mailing list, 2020-11-29): Describes the boot time port conflict with a MacPorts copy on Mojave.
5. [Configurig the postfix MTA to securely forward to a smarthost on macOS](https://brianreiter.org/2020/06/24/postfix-macos/) (brianreiter.org, 2020-06-24): Full setup for relaying mail through an outside server, with comments on the 60 second exit.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss master

Seen it use too much CPU, or know what is missing here? [Open an issue about master](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=master%3A%20&process=master) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22master%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/master.md)
