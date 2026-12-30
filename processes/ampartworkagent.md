---
name: "AMPArtworkAgent"
summary: "Manages media library artwork, such as album covers, for Music, TV, and iPhone, iPad and iPod syncing."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/AMPLibrary.framework/Versions/A/Support/AMPArtworkAgent"
kind: agent
launchd_labels: ["com.apple.AMPArtworkAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AMPArtworkAgent

Manages media library artwork, such as album covers, for Music, TV, and iPhone, iPad and iPod syncing.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Music, TV, iPhone, iPad and iPod syncing, Album artwork |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about AMPArtworkAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AMPArtworkAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AMPArtworkAgent%3A%20&process=AMPArtworkAgent) |

## What it does

This sandboxed per-user agent is managed by launchd and reached through the Mach service com.apple.amp.artworkd. Apple's man page says it has no configuration options and that users should not run it by hand.

**History.** Its man page is dated December 6, 2018; the user reports found start with macOS Catalina in 2020.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AMPArtworkAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AMPLibrary.framework/Versions/A/Support/AMPArtworkAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.1 s in the first hour after startup |
| Wakeups, idle desktop | 57 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Music and TV artwork would probably be missing or stop updating. (inferred)
- Artwork would probably not sync to an iPhone, iPad or iPod. (inferred)

**Supported way to turn it off.** Music \> Settings \> Advanced \> "Automatically update artwork for imported songs". This turns off only those artwork downloads, not the agent.

## Why it gets busy

- The artwork cache is refilling after a reset or a new library, which took about 8 hours for one user with a Catalina-era Mac. ([reported](https://www.johnlarge.co.uk/ampartwork-agent-100-cpu-usage-in-mac-os-catalina-fixed/))
- It gets stuck on some library items. One Catalina user saw high CPU use and thousands of log messages, including "Failed to find the SourceInfo for UUID", while nothing played. ([reported](https://125px.com/articles/computer/macos-catalina-and-music/))
- Heavy disk writes: one forum user reported 130 GB in a day, with no confirmed cause. ([reported](https://forums.macrumors.com/threads/ampartworkagent-is-eating-up-cpu.2284378/), not rechecked)
- A utility developer says this agent and AMPLibraryAgent seek on external drives and can keep them in use. ([reported](https://strawberrysw.com/ampunplugged/))

**Normal or not?** One user saw hours of work while the artwork cache refilled, then it settled. Thousands of repeated log messages while no music played were a library fault for another.

## What you can do

- In Music \> Settings (Preferences in Catalina) \> Advanced, turn off "Automatically Update Artwork". **Risk:** Music stops fetching artwork automatically. For one user, this alone did not stop the high CPU use. ([reported](https://www.johnlarge.co.uk/ampartwork-agent-100-cpu-usage-in-mac-os-catalina-fixed/))
- Export the Music library as XML, hold Option while opening Music to create a new library, then import the XML file. This stopped the loop for one Catalina user. **Risk:** May lose details such as original import dates. Back up the old library and music files first. ([reported](https://125px.com/articles/computer/macos-catalina-and-music/))
- Quit Music, then empty the Documents folder in the agent's container to rebuild the artwork cache. The source did this together with a new library. **Risk:** Covers can be missing for hours while the agent rebuilds. Back up first: the source also empties the Music folder, which deletes local music. ([reported](https://www.johnlarge.co.uk/ampartwork-agent-100-cpu-usage-in-mac-os-catalina-fixed/))

## What it can reach

- **Entitlements:** 17, among them private user data (1), credentials and keys (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.amp.artworkd`.
- **Network:** Its entitlements allow outgoing connections, and it probably downloads artwork from Apple's media services. No source found lists its servers.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.check-by-audit-token`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `com.apple.private.network.system-token-fetch`, `com.apple.security.network.client`

**Other:** `adi-client`, `com.apple.application-identifier`, `com.apple.authkit.client.internal`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.commerce`, `com.apple.private.fpsd.client`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.files.absolute-path.read`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Files

- `~/Library/Containers/com.apple.AMPArtworkAgent/Data/Documents`: The artwork cache, which one user reports refilled after its contents were deleted. ([source](https://www.johnlarge.co.uk/ampartwork-agent-100-cpu-usage-in-mac-os-catalina-fixed/))

## launchd jobs

- `com.apple.AMPArtworkAgent` (agent): `/System/Library/LaunchAgents/com.apple.AMPArtworkAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [AMPArtwork Agent 100% CPU Usage in Mac OS Catalina](https://www.johnlarge.co.uk/ampartwork-agent-100-cpu-usage-in-mac-os-catalina-fixed/) (johnlarge.co.uk, 2020-07-14): Full reset procedure with backup warnings. One commenter says it also worked after upgrading to Big Sur.
2. [macOS catalina and music](https://125px.com/articles/computer/macos-catalina-and-music/) (125px.com, 2020-05-26): Diagnosis of high CPU use in Music and AMPArtworkAgent, with log messages, failed attempts, and the library re-import that worked.
3. [AMPUnplugged](https://strawberrysw.com/ampunplugged/) (strawberrysw.com): Developer's product page on external drives that stay busy or fail to eject. It lists no risks.

## Not known yet

- Result of removing it

## Discuss AMPArtworkAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about AMPArtworkAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AMPArtworkAgent%3A%20&process=AMPArtworkAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AMPArtworkAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ampartworkagent.md)
