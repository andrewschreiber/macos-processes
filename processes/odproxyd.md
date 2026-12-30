---
name: "odproxyd"
summary: "Handles incoming proxy connections to opendirectoryd, the local Open Directory service."
summary_basis: documented
path: "/usr/libexec/odproxyd"
kind: daemon
launchd_labels: ["com.apple.odproxyd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# odproxyd

Handles incoming proxy connections to opendirectoryd, the local Open Directory service.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/odproxyd)

## Is odproxyd a virus?

The genuine odproxyd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.odproxyd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/odproxyd`.

## Can I disable odproxyd?

- Other computers or tools probably cannot reach this Mac's opendirectoryd by proxy. ([unix.com](https://www.unix.com/man-page/mojave/8/ODPROXYD), inferred)

## What does odproxyd do?

launchd runs it as a root daemon, and Apple's man page says not to run it manually. The OpenDirectory framework's session options for a proxy address and port are probably the client side.

**Starts.** On demand.

**Connected with.** Open Directory.

**History.** The man page is dated December 21, 2009. Apple lists the framework's proxy options as available since Mac OS X 10.6.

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
- **Listening sockets:** `com.apple.odproxyd`.
- **Network:** The man page gives no port. An Apple Community thread about an older OS X version reports a listener on TCP port 625, advertised over Bonjour as \_odproxy.\_tcp; we found no source confirming this for current macOS.

## launchd jobs

- `com.apple.odproxyd` (daemon): `/System/Library/LaunchDaemons/com.apple.odproxyd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about odproxyd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=odproxyd%3A%20&process=odproxyd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22odproxyd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
