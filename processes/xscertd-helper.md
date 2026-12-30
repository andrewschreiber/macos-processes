---
name: "xscertd-helper"
summary: "Helper for xscertd, the daemon that signs certificate requests and distributes certificate revocation lists over SCEP."
summary_basis: documented
path: "/usr/libexec/xscertd-helper"
kind: daemon
launchd_labels: ["com.apple.xscertd-helper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# xscertd-helper

Helper for xscertd, the daemon that signs certificate requests and distributes certificate revocation lists over SCEP.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | macOS Server, Open Directory certificate authority, SCEP certificate signing |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about xscertd-helper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22xscertd-helper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=xscertd-helper%3A%20&process=xscertd-helper) |

## What it does

Its man page says only that xscertd uses it for various functions and that it should not be invoked directly. launchd runs it as root with the Mach service com.apple.xscertd.helper.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.xscertd-helper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/xscertd-helper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- On an Open Directory certificate authority, xscertd would probably fail at certificate tasks that depend on this helper. (inferred)

## What you can do

- On macOS Server 5.3 or earlier, if logs mention getCACerts, check in Keychain Access that the private keys of the Open Directory root and intermediate CA certificates list /usr/libexec/xscertd-helper under Access Control. **Risk:** Changes which programs can use the CA private keys. Add only the exact paths Apple lists; the archived article does not cover current macOS. ([documented](https://support.apple.com/en-mo/101266))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.xscertd.helper`.

## launchd jobs

- `com.apple.xscertd-helper` (daemon): `/System/Library/LaunchDaemons/com.apple.xscertd-helper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Verify your certificates for macOS Server 5.3 and earlier](https://support.apple.com/en-mo/101266) (support.apple.com, 2024-06-07): Apple's full steps for checking which tools can use the Open Directory CA keys.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss xscertd-helper

Seen it use too much CPU, or know what is missing here? [Open an issue about xscertd-helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=xscertd-helper%3A%20&process=xscertd-helper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22xscertd-helper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/xscertd-helper.md)
