---
name: "uarppersonalizationd"
summary: "Personalizes firmware in UARP SuperBinary files, for all audiences of Tatsu, according to its man page."
summary_basis: documented
path: "/usr/libexec/uarppersonalizationd"
kind: agent
launchd_labels: ["com.apple.uarppersonalizationd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# uarppersonalizationd

Personalizes firmware in UARP SuperBinary files, for all audiences of Tatsu, according to its man page.

macOS 15, 26, 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/uarppersonalizationd)

## Is uarppersonalizationd a virus?

The genuine uarppersonalizationd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.uarppersonalizationd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/uarppersonalizationd`.

## Can I disable uarppersonalizationd?

- Updates for accessories that need personalized UARP firmware would probably not complete, though no source we found confirms this. (inferred)

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does uarppersonalizationd do?

This launchd agent runs as the logged-in user and probably takes part in accessory firmware updates, as The Apple Wiki lists UARP asset types that carry accessory firmware, such as for AirPods Max 2. Its entitlements include completing UARP asset personalization and access to software update sign-on tokens, but we found no public explanation from Apple.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events.
- **Entitlements:** 9, among them private user data (1). They show what it may do, not what it does.

<details><summary>All 9 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `application-identifier`
- `com.apple.application-identifier`
- `com.apple.private.xpc.launchd.per-user-lookup`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.softwareupdatesso.tokenaccessallowed`
- `com.apple.uarp.asset.personalization.complete`
- `com.apple.uarppersonalization`
- `com.apple.uarppersonalization.btleserver`

</details>

## launchd jobs

- `com.apple.uarppersonalizationd` (agent): `/System/Library/LaunchAgents/com.apple.uarppersonalizationd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about uarppersonalizationd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=uarppersonalizationd%3A%20&process=uarppersonalizationd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22uarppersonalizationd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
