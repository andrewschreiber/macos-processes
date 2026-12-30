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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Open Directory |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about odproxyd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22odproxyd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=odproxyd%3A%20&process=odproxyd) |

## What it does

launchd runs it as a root daemon, and Apple's man page says not to run it manually. The OpenDirectory framework's session options for a proxy address and port are probably the client side.

**History.** The man page is dated December 21, 2009. Apple lists the framework's proxy options as available since Mac OS X 10.6.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.odproxyd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/odproxyd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Other computers or tools probably cannot reach this Mac's opendirectoryd by proxy. ([inferred](https://www.unix.com/man-page/mojave/8/ODPROXYD))

## What it can reach

- **Entitlements:** none.
- **Listening sockets:** `com.apple.odproxyd`.
- **Network:** The man page gives no port. An Apple Community thread about an older OS X version reports a listener on TCP port 625, advertised over Bonjour as \_odproxy.\_tcp; we found no source confirming this for current macOS.

## launchd jobs

- `com.apple.odproxyd` (daemon): `/System/Library/LaunchDaemons/com.apple.odproxyd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss odproxyd

Seen it use too much CPU, or know what is missing here? [Open an issue about odproxyd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=odproxyd%3A%20&process=odproxyd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22odproxyd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/odproxyd.md)
