---
name: "locate.updatedb"
summary: "Builds the file name database that the locate command searches, typically once a week when its launchd job is enabled."
summary_basis: documented
path: "/usr/libexec/locate.updatedb"
kind: daemon
launchd_labels: ["com.apple.locate"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# locate.updatedb

Builds the file name database that the locate command searches, typically once a week when its launchd job is enabled.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions, on a schedule |
| Connected with | locate command in Terminal |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about locate.updatedb](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22locate.updatedb%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=locate.updatedb%3A%20&process=locate.updatedb) |

## What it does

This shell script walks the file system with find and writes file names and paths to /var/db/locate.database. When root starts it, it reruns itself as the unprivileged user nobody, so files that nobody cannot read are left out.

**History.** One developer reports that Mac OS X 10.6 made the update a launchd job, disabled by default; earlier versions used the weekly periodic script.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/locate.updatedb`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- locate finds nothing if the database was never built, and misses newer files if it is old. (inferred)
- Spotlight does not depend on it and keeps its own index. (inferred)

## Why it gets busy

- The weekly rebuild, set for Saturday at 3:15 AM in Apple's published job file. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/shell_cmds/main/locate/locate/com.apple.locate.plist))
- The database file is missing. In Apple's published job file, a keep-alive condition makes an enabled job rebuild /var/db/locate.database when it is absent. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/shell_cmds/main/locate/locate/com.apple.locate.plist))
- A scan of very many files. One user saw an update take close to five hours on an SSD, on an old Mac OS X version. ([reported](https://tenfourfox.blogspot.com/2016/10/a-saturday-mystery-or-locatedb.html))

**Normal or not?** During a rebuild, expect find, sort and tr processes owned by nobody. One writer's first build took a couple of minutes for over a million files; another user's update on an old system took hours.

## What you can do

- If you do not use locate, turn its job off with: sudo launchctl disable system/com.apple.locate. This does not stop a rebuild already running. **Risk:** locate gives old results or none. Command not confirmed on macOS 27. (inferred)
- To exclude folders you do not need, set PRUNEPATHS in /etc/locate.rc, keeping the default excluded paths in the new value. **Risk:** locate no longer finds files in excluded folders. A wrong SEARCHPATHS or FILESYSTEMS value can produce an empty database. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/shell_cmds/main/locate/locate/locate.rc))
- If locate results are out of date, rebuild by hand: sudo /usr/libexec/locate.updatedb **Risk:** Scans the disk again. ([reported](https://eclecticlight.co/2018/03/24/find-files-fast-with-locate/))

## What it can reach

- **Entitlements:** none.

## Files

- `/var/db/locate.database`: The default database, which Apple's published script makes readable by all users. ([source](https://raw.githubusercontent.com/apple-oss-distributions/shell_cmds/main/locate/locate/updatedb.sh))
- `/etc/locate.rc`: Configures which paths and file systems are included or excluded. ([source](https://raw.githubusercontent.com/apple-oss-distributions/shell_cmds/main/locate/locate/locate.rc))
- `/System/Library/LaunchDaemons/com.apple.locate.plist`: The launchd job, marked disabled in Apple's published source. ([source](https://raw.githubusercontent.com/apple-oss-distributions/shell_cmds/main/locate/locate/com.apple.locate.plist))

## launchd jobs

- `com.apple.locate` (daemon): `/System/Library/LaunchDaemons/com.apple.locate.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Find files fast with locate](https://eclecticlight.co/2018/03/24/find-files-fast-with-locate/) (The Eclectic Light Company, 2018-03-24): Shows how to enable the job, force a refresh, and why Home folders are mostly missing.
2. [updatedb.sh, source of locate.updatedb](https://raw.githubusercontent.com/apple-oss-distributions/shell_cmds/main/locate/locate/updatedb.sh) (Apple open source on GitHub): The script itself, including the default excluded paths.
3. [A Saturday mystery, or, locatedb considered harmful](https://tenfourfox.blogspot.com/2016/10/a-saturday-mystery-or-locatedb.html) (TenFourFox Development, 2016-10-08): Traces an hours-long find process to the update on old Mac OS X versions.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss locate.updatedb

Seen it use too much CPU, or know what is missing here? [Open an issue about locate.updatedb](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=locate.updatedb%3A%20&process=locate.updatedb) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22locate.updatedb%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/locate.updatedb.md)
