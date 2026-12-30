---
name: "xscertadmin"
summary: "Lists certificate revocation lists, and adds certificates to them, on a Mac that runs an Open Directory server."
summary_basis: documented
path: "/usr/sbin/xscertadmin"
kind: daemon
launchd_labels: ["com.apple.xscertadmin"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# xscertadmin

Lists certificate revocation lists, and adds certificates to them, on a Mac that runs an Open Directory server.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/xscertadmin)

## Normal or not?

In one published log of an Open Directory server's removal, slapconfig calls xscertadmin with reason code 5 (cessationOfOperation), then unloads the com.apple.xscertadmin job. Both events are part of the removal.

## What you can do

- On macOS Server 5.3 or earlier, if logs show getCACerts messages, check in Keychain Access that Access Control for the ROOT\_CA\_IDENTITY and INT\_CA\_IDENTITY private keys lists /usr/sbin/xscertadmin and the other tools Apple names. **Risk:** Changes which programs can use the server's certificate private keys. Add only the paths Apple lists. The archived procedure ends with a server reboot. ([support.apple.com](https://support.apple.com/en-la/101266), documented)

## Is xscertadmin a virus?

The genuine xscertadmin is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.xscertadmin"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/xscertadmin`.

## Can I disable xscertadmin?

- Probably listing and updating revocation lists on an Open Directory server. A Mac that does not host one probably does not depend on it. (inferred)

## What does xscertadmin do?

This command-line tool also has a launchd job that runs as root; the man page does not say what the job does or when it runs. The add command revokes a certificate by user or record name, by a file of names, or by issuer and serial number, with an optional reason code, while a related daemon, xscertd, signs certificate requests and distributes the lists over SCEP.

**Starts.** On a schedule.

**Connected with.** Open Directory server, macOS Server certificates.

**History.** The macOS 27.3 man page is dated March 11, 2011. An archived Apple article lists the tool for macOS Server 5.3 and earlier.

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

## launchd jobs

- `com.apple.xscertadmin` (daemon): `/System/Library/LaunchDaemons/com.apple.xscertadmin.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Apple Support article 101266 (macOS Server 5.3 and earlier)](https://support.apple.com/en-la/101266) (support.apple.com, 2024-06-07): Apple's full steps for checking which server tools may use the private keys.

## What is missing

Why it gets busy, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about xscertadmin](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=xscertadmin%3A%20&process=xscertadmin) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22xscertadmin%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
