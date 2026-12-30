---
name: "newaliases"
summary: "Rebuilds the mail alias database that Postfix, macOS's built-in mail server, uses to redirect mail addressed to local accounts."
summary_basis: documented
path: "/usr/bin/newaliases"
kind: daemon
launchd_labels: ["com.apple.postfix.newaliases"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# newaliases

Rebuilds the mail alias database that Postfix, macOS's built-in mail server, uses to redirect mail addressed to local accounts.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/newaliases)

## Why it gets busy

- The file /etc/aliases.db does not exist, so the launchd job runs the command to create it (described on Big Sur). ([talk.tidbits.com](https://talk.tidbits.com/t/why-is-postfix-running-on-my-mac/19704), reported)
- The file /etc/postfix/aliases was modified, so the database is built again (described on Big Sur). ([talk.tidbits.com](https://talk.tidbits.com/t/why-is-postfix-running-on-my-mac/19704), reported)

**Normal or not?** A TidBITS Talk user says it should not run at all unless you are modifying /etc/postfix/aliases or /etc/aliases.db is missing.

## What you can do

- If an alias change does not take effect, run "sudo newaliases", then "sudo postfix reload". The man page says an update can take a minute or so to become visible without the reload. **Risk:** A mistake in the alias file changes where local mail goes. (documented)
- If it runs repeatedly, check that /etc/aliases.db exists after a run, since a missing file is reported to start the job. **Risk:** None from looking; checks only one possible cause. ([talk.tidbits.com](https://talk.tidbits.com/t/why-is-postfix-running-on-my-mac/19704), inferred)

## Is newaliases a virus?

The genuine newaliases is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.sendmail"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/bin/newaliases`.

## Can I disable newaliases?

- Alias file edits do not reach the database the mail system uses for lookups. ([leopard-adc.pepas.com](https://leopard-adc.pepas.com/documentation/Darwin/Reference/ManPages/man5/aliases.5.html), documented)

## What does newaliases do?

It is one of the command names of the Postfix sendmail compatibility program, and it does its work by running postalias. A person can run it by hand after editing the alias file. A launchd job also runs it as root. One user who described that job on Big Sur said it starts when /etc/aliases.db is missing or when /etc/postfix/aliases is modified.

**Starts.** Restarted under conditions.

**Connected with.** Postfix, the built-in mail server, Local mail between accounts on the Mac, sendmail command.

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

## Files

- `/etc/postfix/aliases`: Text file of aliases that the command reads. ([source](https://talk.tidbits.com/t/why-is-postfix-running-on-my-mac/19704))
- `/etc/aliases.db`: Indexed database the command generates. ([source](https://talk.tidbits.com/t/why-is-postfix-running-on-my-mac/19704))
- `/System/Library/LaunchDaemons/com.apple.postfix.newaliases.plist`: Launchd job that runs the command. ([source](https://talk.tidbits.com/t/why-is-postfix-running-on-my-mac/19704))

## launchd jobs

- `com.apple.postfix.newaliases` (daemon): `/System/Library/LaunchDaemons/com.apple.postfix.newaliases.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Why is postfix running on my Mac?](https://talk.tidbits.com/t/why-is-postfix-running-on-my-mac/19704) (TidBITS Talk, 2022-08): Covers the Postfix launchd jobs and why the main Postfix process may start.
2. [Mac OS X Manual Page For aliases(5)](https://leopard-adc.pepas.com/documentation/Darwin/Reference/ManPages/man5/aliases.5.html) (Apple Developer Connection mirror): Explains the alias file format and the settings for which databases are updated.

## What is missing

A supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about newaliases](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=newaliases%3A%20&process=newaliases) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22newaliases%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
