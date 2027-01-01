---
title: "Permissions, Ownership and ACLs"
description: "chmod asks \"may this user open the file?\". SELinux and AppArmor also ask \"may this program open it?\". Even root's programs are limited."
head: [{"tag":"title","content":"Permissions, Ownership and ACLs | Linux notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"6. Permissions, Ownership and ACLs","order":6}
---

<nav class="doc-tabs" aria-label="Linux documents" data-pagefind-ignore><a href="/linux/handbook/" aria-current="true">Handbook</a><a href="/linux/interview/">Interview</a><a href="/linux/visual/">Visual guide</a><a href="/linux/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Ubuntu 26.04 and the Red Hat family</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Linux_Learning_Handbook.pdf">Handbook PDF</a></p>

## 6.1 Reading ls -l

```text
-rwxr-x---  1  asha  devops  1240  Dec 25 10:30  deploy.sh
│└┬┘└┬┘└┬┘     └─┬┘  └──┬─┘
│ │  │  others  owner   group
│ │  group: r-x
│ owner: rwx
type
```

| Letter | On a file | On a directory |
|---|---|---|
| `r` (4) | Read the content | List the names |
| `w` (2) | Change the content | Create, delete, rename entries |
| `x` (1) | Run it | Enter it and reach files inside |

The kernel checks **one** set only: owner if you are the owner, else group, else others. Root bypasses `r` and `w`.

**Trap:** To delete a file you need `w` and `x` on the **directory**, not on the file.

**Correction (PDF):** The date in `ls -l` is the last **change of the content**, not the creation. Where the filesystem stores it, `stat` shows the creation time as `Birth`. A dot after the mode (`-rw-r--r--.`) means an SELinux label, a plus an ACL.

> **At work:** Nginx returns `403 Forbidden`, but the file is `644`.
> 
> **Do:** run `namei -l /srv/shop/public/index.html`. It shows every folder on the way; one lacks `x` for others.
> 
> **Not this:** `chmod -R 777 /srv`.

**Say:** "Permissions are read, write, execute for owner, group and others. For directories, execute means passing through, so one parent without `x` blocks everything below it."

**Real-life example:** your room is open, but the building gate is locked. Nobody reaches the room.

## 6.2 chmod

```console
$ touch deploy.sh && chmod 750 deploy.sh
$ stat -c '%a %A' deploy.sh
750 -rwxr-x---
$ chmod g-x,o+r deploy.sh
$ stat -c '%a %A' deploy.sh
744 -rwxr--r--
```

Add the numbers: `7 = 4+2+1 = rwx`, `6 = rw-`, `5 = r-x`, `4 = r--`, `0 = ---`.

| Mode | Use at work |
|---|---|
| `600` | Private key, `.env` |
| `640` | Config with secrets: owner writes, service group reads |
| `644` | Normal files, web pages |
| `755` | Programs, scripts, public folders |
| `750` | Folder for one team |
| `700` | `~/.ssh` |
| `777` | Never in production |

```bash
chmod +x deploy.sh             # make a script runnable
chmod -R u=rwX,g=rX,o= app/    # capital X: execute only for folders (and already executable files)
```

> **At work:** SSH refuses your key: `Permissions 0644 for 'prod.pem' are too open`.
> 
> **Do:** `chmod 400 prod.pem`, or `600`.
> 
> **Not this:** `sudo ssh ...` to get around the warning.

> **At work:** An upload fails with "Permission denied" and someone suggests `chmod -R 777`.
> 
> **Do:** find the service's user (`ps -o user= -C nginx`) and give **that user or group** the right.
> 
> **Not this:** 777. Any process on the machine can then change your code.

**Say:** "Read is 4, write 2, execute 1. I give the smallest mode that works, and I fix ownership before I loosen permissions. 777 hides the problem and opens a security hole."

**Real-life example:** if one colleague cannot open the office, you give them a key. You do not remove the door.

## 6.3 chown and chgrp

```console
$ sudo useradd -r -s /usr/sbin/nologin shop
$ sudo mkdir -p /srv/shop && sudo chown -R shop:shop /srv/shop
$ stat -c '%U:%G' /srv/shop
shop:shop
$ sudo chgrp www-data /srv/shop
$ stat -c '%U:%G' /srv/shop
shop:www-data
```

| Command | When your team needs it |
|---|---|
| `chown shop:shop file` | Owner and group together |
| `chown :devops file` | Group only, like `chgrp` |
| `chown -R shop:shop /srv/shop` | After unpacking a release as root |
| `chown --reference=a b` | Copy ownership from another file |

> **At work:** You ran a deployment with `sudo` once. Now the app cannot write its own logs, because files belong to root.
> 
> **Do:** `chown -R shop:shop /srv/shop /var/log/shop`, and deploy as the service user in future.
> 
> **Not this:** run the app as root so that it "just works".

**Say:** "Many permission problems are ownership problems. Each service has its own user, and I check owner and group before I touch the mode. Only root can give a file to another user."

**Real-life example:** a parcel with the wrong name on it. Correct the name; do not open all parcels.

## 6.4 umask: the default for new files

New files start from `666`, new directories from `777`, and the **umask** bits are removed.

```console
$ umask 022; touch f1; mkdir d1; stat -c '%a' f1 d1
644
755
$ umask 027; touch f2; mkdir d2; stat -c '%a' f2 d2
640
750
```

It **removes bits**; it is not real subtraction: `666` with umask `027` gives `640`, not `639`.

> **At work:** Reports created by a nightly job contain salaries and are readable by everyone (`644`).
> 
> **Do:** put `umask 077` at the top of the script, or `UMask=0077` in the systemd unit.
> 
> **Not this:** `chmod` after creating. For a moment the file was public.

**Say:** "umask lists the permissions to take away from new files. 022 gives 644 and 755; 027 hides files from others."

**Real-life example:** a company rule: "new documents are never visible to visitors", instead of remembering it for each document.

## 6.5 Special bits: SUID, SGID, sticky

| Bit | Number | Effect | Seen in |
|---|---|---|---|
| SUID | 4000 | Program runs as the file's **owner** | `/usr/bin/passwd`: `-rwsr-xr-x` |
| SGID on a directory | 2000 | New files get the directory's **group** | Shared team folder |
| Sticky | 1000 | Only the owner may delete own files | `/tmp`: `drwxrwxrwt` |

```console
$ stat -c '%A' /tmp /usr/bin/passwd
drwxrwxrwt
-rwsr-xr-x
$ sudo groupadd content && sudo mkdir /srv/content
$ sudo chgrp content /srv/content && sudo chmod 2775 /srv/content
$ sudo touch /srv/content/banner.txt && stat -c '%G' /srv/content/banner.txt
content
```

> **At work:** Three people edit files in one folder, and each time the others cannot change them, because new files get the creator's own group.
> 
> **Do:** group `content`, folder mode `2775`, umask `002`.
> 
> **Not this:** fix it by hand with `chown` every evening.

> **At work:** Security audit: "list all SUID programs".
> 
> **Do:** `sudo find / -xdev -perm -4000 -type f` and compare with the expected list. An unknown one is a warning sign.

**Say:** "SUID lets `passwd` update `/etc/shadow` for a normal user. SGID on a directory keeps a common group for team folders. The sticky bit stops users deleting each other's files in `/tmp`."

**Real-life example:** SUID: a cashier may open the till with the manager's authority, but only through the cash register.

## 6.6 ACL: one extra person

Normal permissions know one owner and one group. An **ACL** adds rules for more users or groups.

```console
$ sudo useradd auditor
$ mkdir -p /tmp/acl && cd /tmp/acl && echo data > sales.csv && chmod 640 sales.csv
$ setfacl -m u:auditor:r sales.csv
$ getfacl -c sales.csv
user::rw-
user:auditor:r--
group::r--
mask::r--
other::---

$ setfacl -b sales.csv
$ stat -c '%A' sales.csv
-rw-r-----
```

| Command | When your team needs it |
|---|---|
| `setfacl -m u:auditor:r file` | Give one user access |
| `setfacl -m g:testers:rx dir` | Give a second group access |
| `setfacl -d -m g:testers:rx dir` | **Default**: also for files created later |
| `setfacl -x u:auditor file` | Remove one rule |
| `setfacl -b file` | Remove all rules |

A `+` at the end of `ls -l` (`-rw-r-----+`) means: an ACL exists.

> **At work:** An external auditor needs to read one report folder for two weeks.
> 
> **Do:** an ACL for that user, with a ticket to remove it.
> 
> **Not this:** add the auditor to the finance group, which opens everything else too.

**Say:** "ACLs handle exceptions that owner, group and others cannot express. I use them rarely and document them, because people overlook the plus sign."

**Real-life example:** a guest list at the door, in addition to staff cards.

## 6.7 SELinux and AppArmor: the second lock

:::tip[In simple words]
`chmod` asks "may this **user** open the file?". SELinux and AppArmor also ask "may this **program** open it?". Even root's programs are limited.
:::

| | SELinux | AppArmor |
|---|---|---|
| Default on | RHEL, Rocky, Fedora | Ubuntu, SUSE and openSUSE (older releases) |
| Works with | Labels on files and processes | Paths, one profile per program |
| Status | `getenforce`, `sestatus` | `sudo aa-status` |
| Only log, do not block | `sudo setenforce 0` (until reboot) | `sudo aa-complain /path/to/program` |
| See the label | `ls -Z`, `ps -eZ` | — |
| Find denials | `sudo ausearch -m avc -ts recent` | `sudo journalctl -k \| grep DENIED` |

The two usual fixes on Red Hat systems:

```bash
# files in an unusual folder: give them the web content label, permanently
sudo semanage fcontext -a -t httpd_sys_content_t '/srv/shop/public(/.*)?'
sudo restorecon -Rv /srv/shop/public
# Nginx may open network connections to your app
sudo setsebool -P httpd_can_network_connect on
```

> **At work:** On a Rocky Linux server Nginx returns 502. The app runs, `curl localhost:3000` works, permissions are right. The Nginx log says `Permission denied` while connecting.
> 
> **Do:** `sudo ausearch -m avc -ts recent`. If SELinux blocked it, switch on the boolean `httpd_can_network_connect`.
> 
> **Not this:** `SELINUX=disabled`, the first answer in many forums. It removes a protection for the whole server because of one missing setting.

> **At work:** You moved a page with `mv` from your home folder to the web folder and get 403, although the mode is 644.
> 
> **Do:** `ls -Z` shows a home label: `mv` keeps the old label. Run `sudo restorecon -v file`.
> 
> **Not this:** `chmod 777`. The label is wrong, not the mode.

**Say:** "Standard permissions are discretionary: the owner decides. SELinux and AppArmor are mandatory access control: the system policy decides, also for root's processes. When permissions look right but access is denied, I check the audit log, fix the label or boolean, and leave it in enforcing mode."

**Real-life example:** your card opens the hospital door, but only the pharmacist may open the medicine room, even if a director asks.

## 6.8 Test yourself

1. `rw-r-----` in numbers? — 640.
2. File is 644 but access is denied? — A parent directory has no `x`.
3. What is needed to delete a file? — `w` and `x` on its directory.
4. umask 027, new file mode? — 640.
5. Shared folder with a common group? — SGID, `chmod 2775`.
6. Mode is right, access is still denied on Rocky Linux? — SELinux: `ausearch -m avc -ts recent`.

*Sources: TrainWithShubham 2:46-3:08 · Kunal Kushwaha 1:04-1:11 · freeCodeCamp ch. 12 · **PDF:** File System Permission, ACL*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Introduction to Linux](https://youtu.be/sWbUDq4S6Y8) by freeCodeCamp.org, [Linux For DevOps In One Shot (Hindi)](https://youtu.be/e01GGTKmtpc) by TrainWithShubham, and [Introduction to Linux & Terminal Commands](https://youtu.be/iwolPf6kN-k) by Kunal Kushwaha, with corrections and additions.

</div>
