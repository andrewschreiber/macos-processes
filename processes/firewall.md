---
name: "Firewall"
summary: "Handles user authentication for the macOS Application Firewall, which controls incoming connections to apps."
summary_basis: documented
path: "/usr/libexec/ApplicationFirewall/Firewall"
kind: agent
launchd_labels: ["com.apple.alf.useragent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Firewall

Handles user authentication for the macOS Application Firewall, which controls incoming connections to apps.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Firewall in System Settings \> Network, Application Firewall |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about Firewall](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Firewall%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Firewall%3A%20&process=Firewall) |

## What it does

Apple's man page says it is not meant to be invoked directly; it is a launchd agent, com.apple.alf.useragent, that runs as the logged-in user. A macOS internals book says the firewall daemon may start it through that Mach service but creates its own pop-up dialogs, so this helper may not draw the allow or deny alert.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Firewall"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ApplicationFirewall/Firewall`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Application Firewall user authorization requests would probably fail or go unanswered. (inferred)

**Supported way to turn it off.** System Settings \> Network \> Firewall. This turns off the whole firewall, including its filter on incoming connections.

## Why it gets busy

- The firewall daemon may start it for user authorizations. ([reported](https://newosxbook.com/bonus/vol1ch16.html))

## What you can do

- If an app keeps triggering the prompt after its developer changed signing certificates, remove its old entries from the firewall app list, then reinstall it. **Risk:** The app loses its saved allow or block choice. ([reported](https://developer.apple.com/forums/thread/757989), not rechecked)
- If the prompt returns at each launch of an unsigned command-line binary that you trust, sign it locally with codesign; one user reported that the choice then persisted. **Risk:** Replaces any existing signature; do it only for a binary whose origin you know. ([reported](https://developer.apple.com/forums/thread/740747?answerId=770566022), not rechecked)

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.alf.useragent`.

## Management profile keys

- `com.apple.security.firewall: EnableFirewall`: Turns the firewall, not this helper directly, on or off; the payload must be in a system-scoped profile. ([source](https://developer.apple.com/documentation/devicemanagement/firewall.md))
- `com.apple.security.firewall: Applications`: Lists apps by BundleID, each with an Allowed value that sets whether the firewall allows its connections. ([source](https://developer.apple.com/documentation/devicemanagement/firewall.md))

## launchd jobs

- `com.apple.alf.useragent` (agent): `/System/Library/LaunchAgents/com.apple.alf.useragent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\*OS Internals::User Space, bonus chapter 16](https://newosxbook.com/bonus/vol1ch16.html) (newosxbook.com): Explains how the firewall daemon, this helper and the dialogs fit together.

## Not known yet

- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss Firewall

Seen it use too much CPU, or know what is missing here? [Open an issue about Firewall](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Firewall%3A%20&process=Firewall) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Firewall%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/firewall.md)
