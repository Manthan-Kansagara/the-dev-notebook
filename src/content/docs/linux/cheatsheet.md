---
title: "Linux cheat sheet"
description: "Linux cheat sheet: Shell, files, permissions, processes, services, networking and scripts."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Linux documents" data-pagefind-ignore><a href="/linux/handbook/">Handbook</a><a href="/linux/interview/">Interview</a><a href="/linux/visual/">Visual guide</a><a href="/linux/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Ubuntu 26.04 and the Red Hat family</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Linux_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

## Files and folders

| Command | Use | Command | Use |
|---|---|---|---|
| `ls -lah` / `ls -lt` | Details / newest first | `cp -a src/ dst/` | Copy, keep owner and modes |
| `cd -` / `pwd` | Previous folder / where am I | `mv new current` | Rename, atomic in one filesystem |
| `mkdir -p a/b` | Create with parents | `rm -r dir` | Delete. List first with `ls` |
| `ln -sfn v42 current` | Switch a release link | `stat f`, `file f` | Metadata, real type |

**Where:** `/etc` config · `/var/log` logs · `/srv`, `/opt` apps · `/tmp` throwaway · `/proc` live kernel data · `/etc/fstab` mounts

## Read, search, change text

| Command | Use |
|---|---|
| `less +G f` / `tail -F f` | Large log / live, survives rotation |
| `grep -rin "text" dir` / `-v` / `-c` / `-A5 -B2` | Search / exclude / count / context |
| `sed -i.bak 's/a/b/g' f` / `sed -n '10,20p' f` | Replace with backup / show lines |
| `awk '{print $1}'` / `awk '$5 > 80'` / `awk '{s+=$2} END {print s}'` | Column / condition / sum |
| `sort \| uniq -c \| sort -rn \| head` | Top 10 |
| `jq -r '.items[].name'` | JSON |

## Shell

| Syntax | Use | Syntax | Use |
|---|---|---|---|
| `>` `>>` `2>&1` | Replace, append, add errors | `a && b` / `a \|\| b` | After success / after failure |
| `cmd \| tee f` | Screen and file | `"$var"` | Always quote |
| `export A=1` | Give to child processes | `Ctrl+R`, `Tab`, `!!` | Search, complete, repeat |

## Users and permissions

| Command | Use |
|---|---|
| `useradd -m -s /bin/bash u`, `usermod -aG grp u` | Create, add to group (**keep `-a`**) |
| `usermod -L -e 1 u` | Block a leaver, keys too |
| `sudo -l`, `visudo` | My rights, edit rules safely |
| `chmod 640 f`, `chown user:group f` | Mode, owner |
| `namei -l /path/file` | Which folder blocks access? |
| `setfacl -m u:ann:r f` / `getfacl f` | One extra person / show |

`r=4 w=2 x=1` · 600 key · 640 config · 644 file · 755 program or folder · 2775 team folder · umask 022 → 644/755

## Less common, still asked

| Command | Use | Command | Use |
|---|---|---|---|
| `pushd d` / `popd` | Stack of folders | `at 23:30`, `atq`, `atrm 1` | One-time job |
| `diff3 -m a base b`, `patch -p1` | Merge, apply a patch | `join`, `paste`, `split`, `tac` | Combine, cut, reverse |
| `ausearch -m avc -ts recent` | SELinux denials | `aa-status` | AppArmor |
| `nmcli con up x`, `netplan try` | Permanent network | `timedatectl` | Time zone, NTP |
| `lsmod`, `modprobe x` | Drivers | `mount -t nfs srv:/dir /mnt` | Shared folder |

## Processes, services, logs

| Command | Use |
|---|---|
| `ps aux --sort=-%mem \| head`, `top` | Who uses resources |
| `kill PID`, later `kill -9 PID` | Ask, force |
| `systemctl status / restart / reload / enable --now x` | Services |
| `systemctl daemon-reload` | After editing a unit |
| `journalctl -u x --since "10 min ago"`, `-f`, `-p err -b` | Logs |
| `nohup cmd > log 2>&1 &`, `tmux new -s job` | Survive logout |
| `30 2 * * * /path/job >> /var/log/job.log 2>&1` | Cron: min hour day month weekday |

## System and disk

| Command | Use |
|---|---|
| `cat /etc/os-release`, `uname -rm`, `uptime`, `nproc` | What is this machine |
| `free -h` (read **available**), `vmstat 1` | Memory, swapping |
| `df -hT`, `df -i`, `du -xh --max-depth=1 /var \| sort -h` | Space, inodes, big folders |
| `lsof +L1` | Deleted but still open |
| `apt update && apt install x`, `dnf install x` | Packages |
| `lsblk -f`, `mount`, `findmnt --verify`, `mount -a` | Disks, test fstab |
| `pvcreate` → `vgcreate` → `lvcreate`; `lvextend -r -L +10G` | LVM; grow online |

## Network and remote

| Command | Use |
|---|---|
| `ip -br a`, `ip r`, `ss -ltnp` | Address, gateway, listening ports |
| `nc -zv -w 3 host 5432` | Port: refused = no listener, timeout = firewall |
| `dig +short name`, `getent hosts name` | DNS, what programs see |
| `curl -I URL`, `curl -fsS URL` | Headers, for scripts |
| `mtr -rwc 50 host` | Where packets are lost |
| `ssh -J bastion host`, `ssh -L 5433:localhost:5432 db` | Jump, tunnel |
| `rsync -avzn --delete src/ host:/dst/` | Preview first, then without `n` |
| `ufw allow OpenSSH` **before** `ufw enable` | Do not lock yourself out |

## If this happens, do this

| Situation | Do | Not this |
|---|---|---|
| Permission denied | Check owner, group, parent folders | `chmod 777` |
| Disk full | `df`, `du`, `lsof +L1`, rotate | Delete at random |
| Process hangs | Save logs, `kill`, then `kill -9` | `kill -9` first |
| Config change | Copy, edit, test (`nginx -t`), reload | Edit and restart |
| Port in use | `ss -ltnp`, stop the owner | Change the port |
| Bad release | Roll back, then investigate | Fix live |
| Key too open | `chmod 600 key` | `sudo ssh` |
| Script for cron | Absolute paths, log, `flock` | Trust `PATH` |
| Delete with wildcard | `ls` the same pattern first | `rm -rf $VAR/*` |
| Password in Git | Change the password | Only delete the commit |

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Introduction to Linux](https://youtu.be/sWbUDq4S6Y8) by freeCodeCamp.org, [Linux For DevOps In One Shot (Hindi)](https://youtu.be/e01GGTKmtpc) by TrainWithShubham, and [Introduction to Linux & Terminal Commands](https://youtu.be/iwolPf6kN-k) by Kunal Kushwaha, with corrections and additions.

</div>
