---
name: "DataDetectorsLocalSources"
summary: "Manages the private, per-user content used by Data Detectors, which finds dates, locations and phone numbers in text."
summary_basis: documented
path: "/usr/libexec/DataDetectorsLocalSources"
kind: agent
launchd_labels: ["com.apple.DataDetectorsLocalSources"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# DataDetectorsLocalSources

Manages the private, per-user content used by Data Detectors, which finds dates, locations and phone numbers in text.

macOS 13 to 27 · Seen in a VM, not yet on a Mac · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/datadetectorslocalsources)

## Is DataDetectorsLocalSources a virus?

The genuine DataDetectorsLocalSources is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.DataDetectorsLocalSources"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/DataDetectorsLocalSources`.

## Can I disable DataDetectorsLocalSources?

- Data Detectors would probably lose updates to its private user content; the visible effect in apps is not documented. (inferred)

## What does DataDetectorsLocalSources do?

Apple's man page calls this sandboxed launchd agent the "DataDetectors user source content manager" and says not to run it directly; DataDetectorsSourceAccess controls access to its content. Its entitlements allow access to Contacts and Calendar data, so it probably builds its content from them, but the man page does not say so.

**Starts.** On demand.

**Connected with.** Data Detectors (Edit \> Substitutions \> Data Detectors).

**History.** The man page is dated June 16, 2016, and an online copy shows the tool has existed since at least Mac OS X 10.12.3.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars.
- **Entitlements:** 7, among them private user data (3). They show what it may do, not what it does.

<details><summary>All 7 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`
- `com.apple.security.personal-information.calendars`

**Other**

- `application-identifier`
- `com.apple.datadetectors.source-write.user`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`

</details>

## launchd jobs

- `com.apple.DataDetectorsLocalSources` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.DataDetectorsLocalSources.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [DataDetectorsLocalSources(8) man page](https://www.manpagez.com/man/8/DataDetectorsLocalSources/) (manpagez.com, 2016-06-16): Apple's man page, from Mac OS X 10.12.3.
2. [DataDetectorsSourceAccess(8) man page](https://www.manpagez.com/man/8/DataDetectorsSourceAccess/) (manpagez.com, 2016-06-16): Man page for the related tool that controls access to dynamic sources, from Mac OS X 10.12.3.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about DataDetectorsLocalSources](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DataDetectorsLocalSources%3A%20&process=DataDetectorsLocalSources) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DataDetectorsLocalSources%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
