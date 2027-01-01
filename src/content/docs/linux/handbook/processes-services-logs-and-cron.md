---
title: "Processes, Services, Logs and Cron"
description: "Processes, Services, Logs and Cron: a chapter of the Linux handbook."
head: [{"tag":"title","content":"Processes, Services, Logs and Cron | Linux notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"9. Processes, Services, Logs and Cron","order":9}
---

<nav class="doc-tabs" aria-label="Linux documents" data-pagefind-ignore><a href="/linux/handbook/" aria-current="true">Handbook</a><a href="/linux/interview/">Interview</a><a href="/linux/visual/">Visual guide</a><a href="/linux/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Ubuntu 26.04 and the Red Hat family</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Linux_Learning_Handbook.pdf">Handbook PDF</a></p>

## 9.1 Look at processes: ps, top, htop

:::note[Technical definition]
A process is a running program with its own PID, memory and owner.
:::

| Command | When your team needs it |
|---|---|
| `ps aux \| grep '[n]ginx'` | Is it running? (`[n]` hides grep itself) |
| `pgrep -af shop` | The same, shorter |
| `ps aux --sort=-%mem \| head` | Who eats the memory? |
| `ps -ef --forest`, `pstree -p` | Parent and child |
| `top`: `P` CPU, `M` memory, `1` each core, `q` quit | Live view |
| `htop` | Easier to read; often not installed |

| State | Meaning | What to do |
|---|---|---|
| `R` | Running or ready | Normal |
| `S` | Sleeping, waiting for an event | Normal, most processes |
| `D` | Waiting for disk or network storage, cannot be interrupted | Check the disk, NFS |
| `T` | Stopped (`Ctrl+Z`) | `fg` or `kill` |
| `Z` | Zombie: finished, parent did not collect the result | Fix or restart the **parent** |

> **At work:** Monitoring shows 300 zombies on `web-01`.
> 
> **Do:** `ps -eo pid,ppid,stat,comm | awk '$3 ~ /^Z/'`, find the parent (PPID), report the bug and restart that service.
> 
> **Not this:** `kill -9` on zombies. They are already dead.

**Say:** "ps is a snapshot, top is live. A zombie uses no CPU or memory, only a slot in the process table; the cure is the parent. Many processes in state D point to storage problems."

**Real-life example:** a zombie is a finished exam paper that the teacher never collected.

## 9.2 Load average, CPU and memory

```text
load average: 8.10, 4.20, 1.90      last 1, 5, 15 minutes
```

Compare it with the number of cores (`nproc`). Load 8 on 8 cores is full; on 2 cores, work is queuing. On Linux, load also counts tasks in state `D`, so **load can be high while the CPU is idle**.

| What you see | Meaning | Next command |
|---|---|---|
| High load, high `us` | Programs use the CPU | `top`, then `P` |
| High load, high `wa`, low `us` | Waiting for the disk | `iostat -xz 1`, `iotop` |
| `si`/`so` in `vmstat 1` not 0 | Swapping, too little memory | `ps aux --sort=-%mem` |
| High `st` | The cloud host takes CPU from your VM | Bigger or other instance |

In `free -h`, read **available**, not `free`. Linux uses spare memory as disk cache and gives it back when needed.

> **At work:** An alert says "memory 95% used" on `db-01`. `free -h` shows `free 300M`, `available 9G`.
> 
> **Do:** nothing is wrong. Change the alert to use **available**.
> 
> **Not this:** clear the cache or restart the database.

**Say:** "Load is the average number of tasks running or waiting, including tasks blocked on disk. I compare it with the core count and look at the trend: 8, 4, 2 is getting worse; 2, 4, 8 is recovering."

**Real-life example:** a supermarket: cores are the counters, load is everybody at the counters and in the queues.

## 9.3 Signals: kill, pkill, killall

| Signal | Number | Meaning |
|---|---|---|
| `SIGTERM` | 15 | "Please finish." Default |
| `SIGKILL` | 9 | Stopped by the kernel at once, no clean-up |
| `SIGHUP` | 1 | Terminal closed; many services reload config |
| `SIGINT` | 2 | `Ctrl+C` |
| `SIGSTOP` / `SIGCONT` | 19 / 18 | Pause / continue |

```console
$ sleep 500 &
$ pgrep -x sleep | wc -l
1
$ pkill -TERM -x sleep; sleep 1; pgrep -x sleep || echo "stopped"
stopped
```

> **At work:** The `shop` process hangs and does not stop.
> 
> **Do:** first collect evidence (logs, `ps`, a thread dump), then `systemctl restart shop`. If you must do it by hand: `kill PID`, wait some seconds, and only then `kill -9 PID`.
> 
> **Not this:** `kill -9` as the first step. A database or a payment may be half finished.

> **At work:** You run `pkill java` to stop one app.
> 
> **Do:** `pgrep -af java` first; it shows **three** Java apps. Kill the PID you mean.

**Say:** "kill sends a signal. SIGTERM lets the process close files and finish requests; SIGKILL cannot be caught, so it is the last choice. Docker and Kubernetes do the same: TERM, a waiting time, then KILL."

**Real-life example:** asking a guest to leave and giving them time to take their coat, versus cutting the power.

## 9.4 Background jobs: &, jobs, nohup, tmux

| Command | When your team needs it |
|---|---|
| `./import.sh &` | Free the terminal |
| `Ctrl+Z`, then `bg` | You forgot the `&` |
| `jobs`, `fg %1` | List, bring back |
| `nohup ./import.sh > import.log 2>&1 &` | Continue after logout |
| `tmux new -s import`; `Ctrl+B D`; `tmux attach -t import` | Leave and come back to the same screen |

**Correction (Video):** `nohup` is not a logging tool. It makes a command ignore the hang-up signal, so it survives when you log out. `nohup.out` is only where the output goes if you do not redirect it.

> **At work:** A data import takes four hours and your train leaves in one.
> 
> **Do:** start it inside `tmux`, detach, reconnect from home.
> 
> **Not this:** run it directly in SSH. The Wi-Fi drops and the import dies halfway.

> **At work:** Ravi started the app with `nohup node app.js &`. After a reboot the shop is down.
> 
> **Do:** make it a systemd service (topic 5). `nohup` is for one-time jobs.

**Say:** "For one long manual job I use tmux or nohup. Anything that must always run is a systemd service, which restarts it after a crash or reboot."

**Real-life example:** a slow cooker keeps cooking after you leave the kitchen.

## 9.5 systemd services

```ini
# /etc/systemd/system/shop.service
[Unit]
Description=ShopKart application
Wants=network-online.target
After=network-online.target

[Service]
User=shop
WorkingDirectory=/srv/shop/current
EnvironmentFile=/etc/shop/shop.env
ExecStart=/usr/bin/node server.js
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload          # after changing a unit file
sudo systemctl enable --now shop      # start now and at every boot
systemctl status shop
sudo systemctl edit shop              # small change without touching the original
```

| Command | Effect |
|---|---|
| `start` / `stop` / `restart` | Now only |
| `reload` | Read config again, connections stay (if the service supports it) |
| `enable` / `disable` | At boot: yes / no. Does **not** start or stop it now |
| `is-active`, `is-enabled` | For scripts |
| `systemctl --failed` | What is broken on this server? |

> **At work:** After a reboot Nginx is not running, although it worked for months.
> 
> **Do:** `systemctl is-enabled nginx` says `disabled`. Run `enable --now`, and test a reboot in staging.
> 
> **Not this:** `systemctl start` only. The same incident returns with the next reboot.

> **At work:** You changed the Nginx config.
> 
> **Do:** `sudo nginx -t && sudo systemctl reload nginx`. No customer is disconnected.
> 
> **Not this:** `restart` with an untested config.

**Say:** "systemd is PID 1 and manages services as units. `start` is for now, `enable` is for boot. I run apps under their own user, with `Restart=on-failure`, and read their logs in the journal."

**Real-life example:** `start` is switching a lamp on. `enable` is setting the timer for every evening.

## 9.6 Logs: journalctl, /var/log, logrotate

| Command | When your team needs it |
|---|---|
| `journalctl -u shop -n 100 --no-pager` | Last lines of one service |
| `journalctl -u shop -f` | Live |
| `journalctl -u shop --since "10 min ago"` | Around the incident |
| `journalctl -p err -b` | All errors since boot |
| `journalctl -k`, `dmesg -T` | Kernel: disk errors, out-of-memory kills |
| `journalctl --disk-usage`, `--vacuum-time=14d` | Journal too large |

| File | Content |
|---|---|
| `/var/log/syslog` (Debian), `/var/log/messages` (Red Hat) | General |
| `/var/log/auth.log`, `/var/log/secure` | Logins and sudo |
| `/var/log/nginx/access.log`, `error.log` | Web requests |

```text
# /etc/logrotate.d/shop
/var/log/shop/*.log {
    daily
    rotate 14
    compress
    delaycompress
    missingok
    notifempty
    copytruncate
}
```

`copytruncate` is for apps that cannot reopen their log. A few lines can be lost while copying; if the app supports a reload, use `create` with `postrotate`.

> **At work:** The app disappears at night with no error in its own log.
> 
> **Do:** `journalctl -k | grep -i 'out of memory'`. The kernel's **OOM killer** stopped it. Find the memory leak or set a correct limit.
> 
> **Not this:** only restart it each morning.

**Say:** "I check `systemctl status` and then `journalctl -u` for that time window. Logs need rotation, and on many servers they go to a central system such as Loki or ELK, because a dead server cannot show its logs."

**Real-life example:** the ship's log book: after an accident you read the entries of that hour.

## 9.7 Cron and timers

```text
┌ minute  ┌ hour  ┌ day of month  ┌ month  ┌ day of week (0 and 7 = Sunday)
30        2       *               *        1-5     /usr/local/bin/backup.sh
```

| Schedule | Meaning |
|---|---|
| `*/5 * * * *` | Every 5 minutes |
| `0 9 * * 1` | Mondays at 09:00 |
| `0 0 1 * *` | First day of each month |
| `@reboot` | At start |

```bash
crontab -e            # edit mine
crontab -l            # list mine
sudo crontab -l -u shop
systemctl list-timers # systemd timers
```

A safe line, which logs and cannot overlap itself:

```text
PATH=/usr/local/bin:/usr/bin:/bin
30 2 * * * flock -n /run/lock/backup.lock /usr/local/bin/backup.sh >> /var/log/backup.log 2>&1
```

**Traps.** Cron has a small `PATH`, no aliases, and starts in the home folder. `%` must be written `\%`. The time is the **server's** time zone, often UTC. And `crontab -r` deletes everything without asking (`r` is next to `e`).

> **At work:** "The script works by hand but not in cron."
> 
> **Do:** use absolute paths, set `PATH`, log the output, and test with cron's small environment: `env -i HOME="$HOME" PATH=/usr/bin:/bin /bin/sh -c '/usr/local/bin/backup.sh'`.
> 
> **Not this:** run it as root to see whether that helps.

> **At work:** The backup job stopped three weeks ago. Nobody noticed until a restore was needed.
> 
> **Do:** alert when the job has **not** reported success (a "dead man's switch"), and test restores.

**Say:** "Cron has five time fields. I use absolute paths, redirect both streams, prevent overlap with `flock` and monitor for missing runs. systemd timers are an alternative with logs in the journal and catch-up after downtime."

**Real-life example:** an alarm clock. It rings on time, but does not check that you got up.

## 9.8 Priority and limits: nice, ulimit, lsof

| Command | When your team needs it |
|---|---|
| `nice -n 10 ./report.sh` | Heavy job that should be polite (−20 first, 19 last) |
| `renice -n 10 -p PID` | Already running |
| `ionice -c3 tar ...` | Low disk priority (depends on the I/O scheduler) |
| `ulimit -n` | Open-file limit of this shell |
| `lsof -p PID \| wc -l` | How many files and sockets are open? |
| `lsof +L1` | Deleted files that still use disk space |

> **At work:** Under load the app logs `Too many open files`.
> 
> **Do:** check the real limit in `/proc/PID/limits`, look with `lsof` for a leak, then set `LimitNOFILE=65535` in the unit.
> 
> **Not this:** `ulimit -n` in your own shell. It does not change a running service.

**Say:** "nice changes CPU priority, and a normal user can only lower it. Limits for services belong in the systemd unit. If open files keep growing, raising the limit only delays the failure."

**Real-life example:** nice is letting others go first in the queue when you are not in a hurry.

## 9.9 Once, later: at, atq, atrm and sleep

| | Runs | Use |
|---|---|---|
| `cron` | Again and again | Nightly backup |
| `at` | **Once**, at a time | Restart tonight at 23:30 |
| `sleep` | Waits inside a script | Try again after 5 seconds |

```console
$ echo '/usr/bin/touch /tmp/done' | at now + 10 minutes
warning: commands will be executed using /bin/sh
...
$ atq | wc -l
1
$ atrm 1
$ atq | wc -l
0
$ sleep 1 && echo "waited"
waited
```

| Command | When your team needs it |
|---|---|
| `at 23:30`, `at 8:10 AM tomorrow` | Type the commands, finish with `Ctrl+D` |
| `at -c 3` | Show what job 3 will do |
| `/etc/at.allow`, `/etc/at.deny` | Who may use `at`. For cron: `/etc/cron.allow`, `/etc/cron.deny` |
| `sleep 5`, `sleep 2m`, `sleep 1h` | Seconds, minutes, hours |

If an `allow` file exists, only the users in it may use the tool, and `deny` is ignored. The service is called `atd`; cron's service is `cron` on Debian and Ubuntu, `crond` on Red Hat systems.

> **At work:** You change firewall rules on a remote server and could lock yourself out.
> 
> **Do:** first plan the way back: `echo 'ufw disable' | sudo at now + 5 minutes`. Change the rules. Still connected? Delete the job with `sudo atrm`.
> 
> **Not this:** hope. The next step would be a drive to the data centre.

> **At work:** A deploy script starts the app and at once checks its health. It fails, because the app needs 8 seconds.
> 
> **Do:** a loop: check, `sleep 2`, up to 15 times, then give up.
> 
> **Not this:** one `sleep 60`. It is too long on good days and too short on a bad one.

**Say:** "at runs a job once, cron repeats, sleep only pauses. I use at as a safety net: before a risky firewall change I schedule the rollback in five minutes and cancel it when I am still connected."

**Real-life example:** cron is the daily alarm, at is a single reminder, sleep is waiting for the kettle.

## 9.10 Types of processes, threads and the scheduler

| Type | Example |
|---|---|
| Interactive | `vim`, started from a terminal |
| Batch | A nightly report from cron |
| Daemon | `sshd`: background, no terminal |
| Kernel thread | Shown in square brackets: `[kworker/0:1]` |

| Word | One line |
|---|---|
| Program / process / thread | File on disk / running copy with own memory / worker **inside** a process, shares its memory |
| PID, PPID | Number of the process; of its parent |
| fork and exec | How a process starts another: copy itself, then load the new program |
| Scheduler | Part of the kernel that gives CPU time in small slices |
| Orphan | Parent ended first; systemd (PID 1) or a subreaper adopts it |

```console
$ ps -o pid= -p 1 | tr -d ' '
1
$ ps -o comm= -p 1
systemd
$ sleep 30 & ps -o ni=,nlwp=,stat= -p $! | awk '{print $1, $2}'
0 1
```

`nlwp` is the number of threads. See them with `ps -eLf` or `top -H`.

**Correction (Video):** The freeCodeCamp video says that jobs started with `&` run at lower priority. In bash they do not, as the `0` above shows. Use `nice` if you want that. Another sentence there, "a load of 0.45 means 45% used", is only a rough picture: on Linux the load also counts tasks waiting for the disk.

> **At work:** `top` shows the Java app at 380% CPU, and somebody thinks the display is broken.
> 
> **Do:** explain that 100% is **one core**, so this is almost four cores. `top -H -p PID` shows which thread is busy.
> 
> **Not this:** restart at once. First save the thread list for the developers (`jstack PID`), or you will see the same again tomorrow.

**Say:** "A process has its own memory; threads share the memory of their process, so they are cheaper but one bad thread can crash all. New processes come from fork and exec. The scheduler shares the CPU between runnable tasks according to priority."

**Real-life example:** processes are separate restaurants, threads are cooks in the same kitchen. Cooks share the fridge, and one fire stops all of them.

## 9.11 Test yourself

1. Service runs now but not after reboot? — `systemctl enable`.
2. First signal to send? — SIGTERM (15).
3. High load, idle CPU? — Tasks waiting for I/O, state `D`.
4. Edited a unit file, nothing changed? — `daemon-reload`, then restart.
5. How do you remove a zombie? — Fix or restart its parent.
6. Run a job once tonight? — `at 23:30`.
7. What do threads share? — The memory of their process.

*Sources: freeCodeCamp ch. 9 · TrainWithShubham 0:40, 1:50-1:57 · Kunal Kushwaha 1:33, 1:43, 1:47 · systemd and cron details added*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Introduction to Linux](https://youtu.be/sWbUDq4S6Y8) by freeCodeCamp.org, [Linux For DevOps In One Shot (Hindi)](https://youtu.be/e01GGTKmtpc) by TrainWithShubham, and [Introduction to Linux & Terminal Commands](https://youtu.be/iwolPf6kN-k) by Kunal Kushwaha, with corrections and additions.

</div>
