---
name: "studentd"
summary: "Student side of Apple's Classroom app, which lets teachers guide, view or lock student Macs. Can run without classes."
summary_basis: documented
path: "/usr/libexec/studentd"
kind: agent
launchd_labels: ["com.apple.studentd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# studentd

Student side of Apple's Classroom app, which lets teachers guide, view or lock student Macs. Can run without classes.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions |
| Connected with | Classroom app, Classroom settings in System Settings, AirPlay and View Screen by a teacher, Locking a student Mac or app |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about studentd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22studentd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=studentd%3A%20&process=studentd) |

## What it does

This launchd agent runs as the logged-in user and is kept alive; Apple's man page says not to invoke it directly. Teachers can also lock a single app or send a student's screen to an Apple TV with AirPlay, and the student's Classroom settings or device management decide what needs asking.

**History.** It first appeared in macOS 10.14.4, alongside Classroom 2.0, and was not in 10.14.3, according to The Eclectic Light Company. It was still present in 10.14.6.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.studentd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/studentd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Teachers probably could not view, lock or guide the Mac in Classroom. (inferred)

**Supported way to turn it off.** System Settings \> Classroom: select a class, then click Remove Class. This is not documented to stop studentd. The pane appears only on Macs managed by a school or institution, and classes installed by device management cannot be removed there.

## Why it gets busy

- Login: in macOS 10.14.4 it checked for a user security certificate and created one if needed. ([reported](https://eclecticlight.co/2019/04/01/back-to-school-studentd-and-classroom-in-mojave-10-14-4/))
- Bluetooth browsing. In macOS 10.14.6 its log reported "stopping Bluetooth browsing" and "scanning all zones", on a Mac never used with Classroom. ([reported](https://eclecticlight.co/2019/07/24/studentd-and-its-self-signed-certificate-are-permanent-fixtures-in-mojave/))

**Normal or not?** Its presence alone is not a sign of a problem or of school management. The man page says it might be running without classes configured. In Mojave, log lines such as \\"studentd is unconfigured because the device is unsupervised\\" were seen on a Mac not connected to Classroom.

## What you can do

- If a teacher sees only one of several cloned Macs, check for copies of AdHocConfiguration.plist and AdHocEnrollmentRecords.plist in ~/Library/studentd. One admin fixed this by deleting both files for each user. **Risk:** One admin's report, not Apple advice. Students may have to rejoin classes, so back up the files first. ([reported](https://community.jamf.com/t5/jamf-pro/classroom-teacher-app-only-showing-1-student-at-at-time-on-add/td-p/217426), not rechecked)
- If nearby classes do not connect, check that Bluetooth is on, Wi-Fi allows client-to-client traffic, and ports 3284 and 3285 are open. Port 3283 no longer works for Classroom. **Risk:** Lets devices on that Wi-Fi reach each other; limit it to the school network. ([documented](https://support.apple.com/en-au/guide/classroom/apdd491bf924/mac))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceAppleEvents`, screen recording, `kTCCServiceSystemPolicyDownloadsFolder`.
- **Entitlements:** 47, among them private user data (2), credentials and keys (3), kernel and hardware (1), Network and iCloud (6). They show what it may do, not what it does.
- **Mach services:** `com.apple.studentd`, `com.apple.usernotifications.delegate.com.apple.studentd.notifications`.
- **Network:** Apple's Classroom guide, which does not name studentd, says nearby classes need Bluetooth, Wi-Fi with client-to-client traffic, and open ports 3284 (document sharing) and 3285 (Classroom communication). Remote classes need only internet access.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Credentials and keys:** `com.apple.ClassroomKit.KeychainMigrationService-access`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.iokit.batterydataprecise`

**Network and iCloud:** `com.apple.private.ids.firewall`, `com.apple.private.ids.icloud-signin-hack`, `com.apple.private.ids.idquery-cache`, `com.apple.private.ids.idsquery`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`

**Other:** `application-identifier`, `com.apple.ClassroomKit.BooksService-access`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.avfoundation.allow-system-wide-context`, `com.apple.avfoundation.allows-access-to-device-list`, `com.apple.avfoundation.allows-set-output-device`, `com.apple.classroom.AppLockHelper-access`, `com.apple.developer.ClassKit-environment`, `com.apple.developer.hardened-process`, `com.apple.dmd-access`, `com.apple.dmd.operation.fetch-safari-bookmarks`, `com.apple.launchservices.allowedlaunchenvironmentvariables`, `com.apple.private.ClassKit.dashboard`, `com.apple.private.ClassKit.internal`, `com.apple.private.SkyLight.displaycontrol`, `com.apple.private.accounts.allaccounts`, `com.apple.private.canGetAppLinkInfo`, `com.apple.private.guided-browsing-client`, `com.apple.private.launchservices.allowedtolaunchwithenvironmentvariables`, `com.apple.private.managedclient.certpayloadrecovery`, `com.apple.private.managedclient.configurationprofiles`, `com.apple.private.notificationcenter-system`, `com.apple.private.safari.can-read-bookmarks`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sessionagent.spi`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.runningboard.process-state`, `com.apple.security.application-groups`, `com.apple.security.automation.apple-events`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.wirelessproxd-location`, `platform-application`

</details>

## Files

- `~/Library/studentd/AdHocConfiguration.plist`: Configuration keys, including AutoAssistEnabled and CloudSyncingEnabled. Seen in macOS 10.14.4. ([source](https://eclecticlight.co/2019/04/01/back-to-school-studentd-and-classroom-in-mojave-10-14-4/))
- `~/Library/studentd/Events/LogEvents.db`: SQLite event log. In macOS 10.14.4 it appeared unused unless Classroom was configured. ([source](https://eclecticlight.co/2019/04/01/back-to-school-studentd-and-classroom-in-mojave-10-14-4/))
- `~/Library/studentd/AdHocEnrollmentRecords.plist`: One of two files that an admin said caused trouble when copied to cloned Macs. ([source](https://community.jamf.com/t5/jamf-pro/classroom-teacher-app-only-showing-1-student-at-at-time-on-add/td-p/217426))
- `Login keychain`: In macOS 10.14.4 studentd generated and added a root certificate whose name starts with "member:", which macOS does not trust. ([source](https://eclecticlight.co/2019/03/30/mojave-10-14-4s-strange-new-security-certificate/))

## Management profile keys

- `allowRemoteScreenObservation`: When false, blocks Classroom screen observation and turns off the macOS Screen Sharing service. Available since macOS 10.14.4. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `forceClassroomAutomaticallyJoinClasses`: When true, grants the teacher's requests without prompting the student. Needs a supervised Mac with macOS 10.14.4 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `forceClassroomUnpromptedAppAndDeviceLock`: When true, teachers can lock apps or the device without prompting. Needs a supervised Mac with macOS 10.14.4 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.studentd` (agent): `/System/Library/LaunchAgents/com.apple.macos.studentd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Back to school: studentd and Classroom in Mojave 10.14.4](https://eclecticlight.co/2019/04/01/back-to-school-studentd-and-classroom-in-mojave-10-14-4/) (The Eclectic Light Company, 2019-04-01): Details its files, log messages, certificate and behavior on a Mac not used with Classroom.
2. [Mojave 10.14.4's strange new security certificate](https://eclecticlight.co/2019/03/30/mojave-10-14-4s-strange-new-security-certificate/) (The Eclectic Light Company, 2019-03-30): Traces an unexpected login keychain certificate to studentd; comments report what happened after removal.
3. [studentd and its self-signed certificate are permanent fixtures in Mojave](https://eclecticlight.co/2019/07/24/studentd-and-its-self-signed-certificate-are-permanent-fixtures-in-mojave/) (The Eclectic Light Company, 2019-07-24): macOS 10.14.6 follow-up, concluding that it is meant to run on every Mojave Mac.
4. [Classroom Teacher App only showing 1 student at at time on Add](https://community.jamf.com/t5/jamf-pro/classroom-teacher-app-only-showing-1-student-at-at-time-on-add/td-p/217426) (Jamf Nation): An admin links duplicate student entries on cloned Macs to copied studentd files.

## Not known yet

- Result of removing it

## Discuss studentd

Seen it use too much CPU, or know what is missing here? [Open an issue about studentd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=studentd%3A%20&process=studentd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22studentd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/studentd.md)
