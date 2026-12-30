---
name: "xscertd"
summary: "Signs certificate requests and distributes certificate revocation lists (CRLs) using SCEP, a protocol devices use to request certificates."
summary_basis: documented
path: "/usr/libexec/xscertd"
kind: daemon
launchd_labels: ["com.apple.xscertd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# xscertd

Signs certificate requests and distributes certificate revocation lists (CRLs) using SCEP, a protocol devices use to request certificates.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_ces |
| Starts | On demand |
| Connected with | macOS Server, Open Directory certificate authority |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about xscertd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22xscertd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=xscertd%3A%20&process=xscertd) |

## What it does

launchd runs it as a system daemon under the \_ces account, not root. We found no source that describes what uses it on a current Mac without macOS Server.

**History.** Its man page is dated April 6, 2010, Apple's archived troubleshooting article covers macOS Server 5.3 and earlier, and macOS 27.3 still includes the daemon.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.xscertd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/xscertd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Devices probably could not get certificates over SCEP from a certificate authority on this Mac, or fetch revocation lists from this daemon. (inferred)

## What you can do

- On macOS Server 5.3 or earlier, find the private keys of the Open Directory root and intermediate certificate authorities in Keychain Access, and check that Access Control allows slapconfig, xscertd-helper, xscertadmin and servermgrd. **Risk:** Changes who can use a certificate authority's private keys. Add only the tools and paths Apple lists; the archived article does not cover current macOS. ([documented](https://support.apple.com/en-la/101266))

## What it can reach

- **Entitlements:** none.
- **Listening sockets:** `Listener`.
- **Network:** Apple lists incoming TCP port 1640 for SCEP access to the certificate authority in macOS Server before 5.3, but does not name xscertd there, so the link is an inference.

## launchd jobs

- `com.apple.xscertd` (daemon): `/System/Library/LaunchDaemons/com.apple.xscertd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Verify your certificates for macOS Server 5.3 and earlier](https://support.apple.com/en-la/101266) (support.apple.com, 2024-06-07): Apple's full steps for checking the certificate authority identities and key access xscertd-helper needs.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Its files on disk

## Discuss xscertd

Seen it use too much CPU, or know what is missing here? [Open an issue about xscertd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=xscertd%3A%20&process=xscertd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22xscertd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/xscertd.md)
