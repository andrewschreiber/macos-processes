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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/xscertd-helper)

## What you can do

- On macOS Server 5.3 or earlier, if logs mention getCACerts, check in Keychain Access that the private keys of the Open Directory root and intermediate CA certificates list /usr/libexec/xscertd-helper under Access Control. **Risk:** Changes which programs can use the CA private keys. Add only the exact paths Apple lists; the archived article does not cover current macOS. ([support.apple.com](https://support.apple.com/en-mo/101266), documented)

## Is xscertd-helper a virus?

The genuine xscertd-helper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.xscertd-helper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/xscertd-helper`.

## Can I disable xscertd-helper?

- On an Open Directory certificate authority, xscertd would probably fail at certificate tasks that depend on this helper. (inferred)

## What does xscertd-helper do?

Its man page says only that xscertd uses it for various functions and that it should not be invoked directly. launchd runs it as root with the Mach service com.apple.xscertd.helper.

**Starts.** On demand.

**Connected with.** macOS Server, Open Directory certificate authority, SCEP certificate signing.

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
- **Mach services:** `com.apple.xscertd.helper`.

## launchd jobs

- `com.apple.xscertd-helper` (daemon): `/System/Library/LaunchDaemons/com.apple.xscertd-helper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Verify your certificates for macOS Server 5.3 and earlier](https://support.apple.com/en-mo/101266) (support.apple.com, 2024-06-07): Apple's full steps for checking which tools can use the Open Directory CA keys.

## What is missing

Why it gets busy, how to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about xscertd-helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=xscertd-helper%3A%20&process=xscertd-helper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22xscertd-helper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
