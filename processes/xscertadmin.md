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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On a schedule |
| Connected with | Open Directory server, macOS Server certificates |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about xscertadmin](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22xscertadmin%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=xscertadmin%3A%20&process=xscertadmin) |

## What it does

This command-line tool also has a launchd job that runs as root; the man page does not say what the job does or when it runs. The add command revokes a certificate by user or record name, by a file of names, or by issuer and serial number, with an optional reason code, while a related daemon, xscertd, signs certificate requests and distributes the lists over SCEP.

**History.** The macOS 27.3 man page is dated March 11, 2011. An archived Apple article lists the tool for macOS Server 5.3 and earlier.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.xscertadmin"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/xscertadmin`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably listing and updating revocation lists on an Open Directory server. A Mac that does not host one probably does not depend on it. (inferred)

## Why it gets busy

**Normal or not?** In one published log of an Open Directory server's removal, slapconfig calls xscertadmin with reason code 5 (cessationOfOperation), then unloads the com.apple.xscertadmin job. Both events are part of the removal.

## What you can do

- On macOS Server 5.3 or earlier, if logs show getCACerts messages, check in Keychain Access that Access Control for the ROOT\_CA\_IDENTITY and INT\_CA\_IDENTITY private keys lists /usr/sbin/xscertadmin and the other tools Apple names. **Risk:** Changes which programs can use the server's certificate private keys. Add only the paths Apple lists. The archived procedure ends with a server reboot. ([documented](https://support.apple.com/en-la/101266))

## What it can reach

- **Entitlements:** none.

## launchd jobs

- `com.apple.xscertadmin` (daemon): `/System/Library/LaunchDaemons/com.apple.xscertadmin.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Apple Support article 101266 (macOS Server 5.3 and earlier)](https://support.apple.com/en-la/101266) (support.apple.com, 2024-06-07): Apple's full steps for checking which server tools may use the private keys.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- What it connects to
- Its files on disk

## Discuss xscertadmin

Seen it use too much CPU, or know what is missing here? [Open an issue about xscertadmin](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=xscertadmin%3A%20&process=xscertadmin) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22xscertadmin%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/xscertadmin.md)
