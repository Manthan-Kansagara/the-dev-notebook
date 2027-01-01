---
title: "Users, Groups and sudo"
description: "Give rights to a role, not to each person."
head: [{"tag":"title","content":"Users, Groups and sudo | Linux notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"5. Users, Groups and sudo","order":5}
---

<nav class="doc-tabs" aria-label="Linux documents" data-pagefind-ignore><a href="/linux/handbook/" aria-current="true">Handbook</a><a href="/linux/interview/">Interview</a><a href="/linux/visual/">Visual guide</a><a href="/linux/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Ubuntu 26.04 and the Red Hat family</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Linux_Learning_Handbook.pdf">Handbook PDF</a></p>

## 5.1 Who is on this machine: whoami, id, who, w, last

| Command | When your team needs it |
|---|---|
| `whoami` | Am I root right now? |
| `id asha` | Which groups does Asha have? (permission problems) |
| `who`, `w` | Who else is logged in before I reboot? |
| `last -n 20` | Who logged in yesterday? |
| `getent passwd ravi` | Does the user exist, also in a company directory (LDAP)? |

```console
$ whoami
ubuntu
$ id -u
1000
$ id -u root
0
```

| User type | UID (usual) | Purpose |
|---|---|---|
| root | 0 | Can do everything |
| System | 1-999 | Run services: `www-data`, `postgres` |
| Normal | from 1000 | People |

> **At work:** You must restart `web-01`, and `w` shows Ravi running a data fix.
> 
> **Do:** message Ravi, agree a time, then reboot.
> 
> **Not this:** reboot because "it only takes a minute".

**Say:** "The kernel identifies users by UID, not by name. UID 0 is root. Services run as their own system users so that a compromised service has limited rights."

**Real-life example:** an employee number identifies you; two people may share a name.

## 5.2 Create and manage users

```console
$ sudo useradd -m -s /bin/bash imran
$ id imran
uid=1001(imran) gid=1001(imran) groups=1001(imran)
$ getent passwd imran
imran:x:1001:1001::/home/imran:/bin/bash
$ sudo usermod -c "Imran, backend intern" imran
$ getent passwd imran | cut -d: -f5
Imran, backend intern
```

| Command | When your team needs it |
|---|---|
| `useradd -m -s /bin/bash imran` | New joiner. `-m` home folder, `-s` shell |
| `adduser imran` | Friendly, interactive version (Debian, Ubuntu) |
| `passwd imran` | Set a password |
| `useradd -r -s /usr/sbin/nologin shop` | Account for a service, nobody can log in |
| `usermod -s /usr/sbin/nologin imran` | Block shell login |
| `chage -l imran`, `chage -M 90 imran` | Password age policy |
| `userdel -r imran` | Remove the user **and** the home folder |

| File | Holds |
|---|---|
| `/etc/passwd` | `name:x:UID:GID:comment:home:shell`, readable by all |
| `/etc/shadow` | Password **hashes** and ageing, root only |
| `/etc/group` | `group:x:GID:members` |

> **At work:** Imran leaves the company today.
> 
> **Do:** lock at once: `usermod -L -e 1 imran`, end sessions with `pkill -KILL -u imran`, check `crontab -l -u imran`, archive the home folder, then delete according to policy.
> 
> **Not this:** only `passwd -l`. It blocks the password, but an **SSH key still works**. Expiring the account (`-e 1`) blocks both.

**Say:** "For a new joiner I create a personal account, add the right groups and install their SSH key. For a leaver I expire the account, kill sessions and check cron jobs and keys, before deleting. No shared accounts, because then nobody knows who did what."

**Real-life example:** on the last day the access card is cancelled first; the desk is cleared later.

## 5.3 Groups

:::tip[In simple words]
Give rights to a role, not to each person.
:::

```console
$ sudo groupadd devops
$ sudo usermod -aG devops imran
$ id -nG imran
imran devops
$ getent group devops | cut -d: -f1,4
devops:imran
$ sudo gpasswd -d imran devops
Removing user imran from group devops
```

| Command | When your team needs it |
|---|---|
| `usermod -aG docker asha` | Add to one more group |
| `gpasswd -d asha docker` | Remove from a group |
| `gpasswd -M a,b,c testers` | Set the **whole** member list |
| `groupdel testers` | Role no longer exists |
| `newgrp docker` | Use a new group now, without a new login |

**Trap:** `usermod -G docker asha` **without `-a`** removes Asha from every other extra group, including `sudo`. On a server where Asha was the only admin, nobody can fix it easily.

**Trap:** Group changes apply at the **next login**. In the video the new group did not appear in `id` for exactly this reason.

> **At work:** Eight testers need to read the app logs.
> 
> **Do:** create the group `testers`, give the group read access, add the eight people. The ninth is one command.
> 
> **Not this:** `chmod 777` on the log folder, or eight separate rules.

**Say:** "I grant permissions to groups and put users into groups. I always use `usermod -aG`, because without `-a` it replaces the existing groups. Membership of the `docker` group is effectively root, so I treat it that way."

**Real-life example:** the hotel gives keys to "housekeeping", not to forty people one by one.

## 5.4 sudo and su

| | `su - user` | `sudo command` |
|---|---|---|
| Asks for | The **other** user's password | **Your** password |
| Scope | A whole session | One command |
| Log | Only that you switched | Every command, with your name |

```bash
sudo systemctl restart nginx     # one command as root
sudo -u postgres psql            # one command as another user
sudo -i                          # root shell, only when really needed
sudo -l                          # what am I allowed to do?
sudo visudo -f /etc/sudoers.d/shop   # edit rules with a syntax check
```

A rule that lets developers restart one service only:

```text
%developers ALL=(root) /usr/bin/systemctl restart shop, /usr/bin/systemctl status shop
```

Members of `sudo` (Debian family) or `wheel` (Red Hat family) are full administrators.

> **At work:** Developers wait for DevOps every time `shop` must be restarted on staging.
> 
> **Do:** give them exactly that command through a file in `/etc/sudoers.d`, checked with `visudo`.
> 
> **Not this:** `ALL=(ALL) NOPASSWD: ALL` for everyone, sharing the root password, or editing `/etc/sudoers` with a normal editor. One syntax error can break `sudo` for all.

**Correction (Video):** The video calls sudo "a group". `sudo` is a **command**. On Ubuntu there is also a group with that name, whose members may use it.

**Say:** "I disable direct root login and use personal accounts with sudo, because it gives least privilege and an audit trail. Rules go in `/etc/sudoers.d` and are edited with `visudo`."

**Real-life example:** a bank employee signs for the vault key each time, instead of keeping it at home.

## 5.5 Power commands: shutdown, reboot, poweroff

| Command | When your team needs it |
|---|---|
| `sudo shutdown -r +10 "Kernel update"` | Planned reboot, warns logged-in users |
| `sudo shutdown -c` | Cancel it |
| `sudo reboot` | Now |
| `sudo poweroff` | Off. On a cloud VM you then need the console |
| `uptime`, `last reboot` | Did it really restart, and when? |

> **At work:** A kernel security update needs a reboot of both web servers.
> 
> **Do:** take `web-01` out of the load balancer, reboot, check health, put it back. Then `web-02`.
> 
> **Not this:** reboot both at the same time.

**Say:** "I reboot in a rolling way: drain, reboot, verify, return, next. Before that I check that every service is enabled, so it starts again by itself."

**Real-life example:** a bank with two counters closes one at a time for repair.

## 5.6 Defaults, group admins and the effective user

| File or command | What it decides |
|---|---|
| `/etc/skel` | Files copied into every **new** home folder |
| `useradd -D`, `/etc/default/useradd` | Default shell, home base, expiry |
| `/etc/login.defs` | UID ranges, password ageing |
| `groupmod -n new old` | Rename a group; its GID stays, so files stay correct |
| `gpasswd -A asha testers` | Asha may add and remove members without being root |
| `/etc/gshadow` | Group password, group admins, members |
| `usermod -l newname oldname` | Rename a login. The home folder keeps the old name; add `-d /home/newname -m` |

```console
$ ls -A /etc/skel
.bash_logout
.bashrc
.profile
$ echo "Read https://wiki.shopkart.example/start" | sudo tee /etc/skel/WELCOME.txt > /dev/null
$ sudo useradd -m meera && sudo ls /home/meera
WELCOME.txt
$ sudo groupadd qa && sudo groupmod -n testers qa
$ sudo gpasswd -A ubuntu testers
$ gpasswd -a meera testers
Adding user meera to group testers
```

The last command ran **without** `sudo`, because `ubuntu` is now admin of that group.

**Real and effective user.** Each process has a **real** UID (who started it) and an **effective** UID (whose rights count). They are normally the same. When you run `passwd`, the real one is you and the effective one is root: that is SUID at work (Chapter 6). See both with `ps -o ruser,euser,comm -p PID`.

**Correction (PDF):** `gpasswd -M rahul,virat,rohit ibmgrp` is described as "add multiple member". It **replaces** the whole list: everyone who is not named loses the group. To add, repeat `gpasswd -a user group`. And do not open the rules with `vim /etc/sudoers`, as the PDF shows; use `visudo`.

> **At work:** Every new joiner needs the same `.vimrc`, aliases and a link to the wiki.
> 
> **Do:** put them in `/etc/skel` once, best through Ansible, so that all servers have the same.
> 
> **Not this:** copy your own home folder. Your SSH keys and tokens would go with it.

> **At work:** The test lead asks you three times a week to add people to `testers`.
> 
> **Do:** `sudo gpasswd -A lead testers`. The lead manages that one group, without root.
> 
> **Not this:** give the lead full `sudo` for this.

**Say:** "`/etc/skel` is the template for new home folders, and `useradd -D` shows the defaults. Every process has a real and an effective UID; the kernel checks rights with the effective one, which is how SUID programs work."

**Real-life example:** a deputy signs with the director's authority (effective), but the log shows who held the pen (real).

## 5.7 Test yourself

1. Add a user to a group without losing others? — `usermod -aG`.
2. Where are password hashes? — `/etc/shadow`.
3. `passwd -l` was used but the person still logs in. Why? — SSH key; expire the account.
4. Safe way to edit sudo rules? — `visudo`.
5. New group not visible in `id`? — Log in again.
6. Files for every new home folder? — `/etc/skel`.
7. Does `gpasswd -M a,b team` add or replace? — Replace.

*Sources: freeCodeCamp ch. 5, 12 · TrainWithShubham 1:57-2:46 · Kunal Kushwaha 0:50, 1:37 · **PDF:** User Management, Group Management*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Introduction to Linux](https://youtu.be/sWbUDq4S6Y8) by freeCodeCamp.org, [Linux For DevOps In One Shot (Hindi)](https://youtu.be/e01GGTKmtpc) by TrainWithShubham, and [Introduction to Linux & Terminal Commands](https://youtu.be/iwolPf6kN-k) by Kunal Kushwaha, with corrections and additions.

</div>
