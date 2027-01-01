---
title: "Linux interview questions"
description: "Linux interview questions: Shell, files, permissions, processes, services, networking and scripts."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Linux documents" data-pagefind-ignore><a href="/linux/handbook/">Handbook</a><a href="/linux/interview/" aria-current="true">Interview</a><a href="/linux/visual/">Visual guide</a><a href="/linux/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Ubuntu 26.04 and the Red Hat family</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Linux_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

Questions with short spoken answers, real-life examples and traps.

Say each answer aloud before you read it.

## Part A: Foundations

### 1. What happens when you open a website?

**Say:** "The browser resolves the domain through DNS, opens a TCP and TLS connection to the server, and sends an HTTP request. A web server returns static content or forwards to an application server, which may query a database. The response comes back the same way."

**Real-life example:** a restaurant. DNS is the map, the waiter is the web server, the kitchen is the application, the store room is the database.

### 2. What is Linux, and why do companies use it on servers?

**Say:** "Linux is a kernel; Ubuntu or RHEL is a full operating system built on it. Companies prefer it on servers because it is free, stable, scriptable and is the base for containers."

**Real-life example:** the kernel is an engine; distributions are different cars built around the same engine.

### 3. How do you choose a distribution?

**Say:** "I pick a distribution on support period, package manager and what the company already runs. In production I choose an LTS or enterprise release, not the newest one."

**Real-life example:** a delivery company buys the van its mechanics can repair, not the newest model.

### 4. What is the difference between kernel, shell and terminal?

**Say:** "The shell is a user-space program that interprets commands; the kernel does the work through system calls. The terminal only displays the shell."

**Real-life example:** you tell the waiter (shell), the waiter tells the kitchen (kernel). You never touch the stove (hardware).

### 5. Explain the Linux boot process.

**Say:** "Firmware runs a hardware check and starts GRUB. GRUB loads the kernel and initramfs. The kernel mounts the root filesystem and starts systemd as PID 1, which starts services until the default target is reached."

**Real-life example:** opening a shop: the guard unlocks (firmware), the manager arrives (GRUB), lights go on (kernel), staff take their places (systemd services).

### 6. How do you practise Linux?

**Say:** "I practise in WSL and disposable containers, and I use a VM for disks and boot topics because containers share the host's kernel."

**Real-life example:** pilots learn in a simulator because crashing there is free.

### 7. What is a daemon, and what is the Unix philosophy?

**Say:** "A daemon is a background process such as sshd. The Unix idea is small tools with one job, joined by pipes, and one file interface for data and devices. That is why the same `grep` works on a log, on `/proc` and on the output of another command."

**Real-life example:** kitchen tools: a knife, a pan and a sieve combine into any meal. One giant machine makes only one.

### 8. Why do servers have no desktop?

**Say:** "Servers run `multi-user.target` without a graphical desktop: less memory, fewer packages to patch, smaller attack surface. The desktop is just another systemd service, so if it freezes I switch to a virtual terminal or use SSH."

**Real-life example:** the display in a lift is broken, but the lift still moves. You take the service panel to repair the display.

### 9. How do you install many servers in the same way?

**Say:** "I do not install servers by hand. In the cloud I start from an image and configure with cloud-init and Terraform; on physical machines I use Kickstart or autoinstall. `/var` gets its own filesystem, so logs cannot fill the root."

**Real-life example:** a restaurant chain opens each branch from the same building plan, not from memory.

## Part B: Files and directories

### 10. Explain the Linux directory structure.

**Say:** "Linux has a single tree from root. Configuration is in `/etc`, variable data and logs in `/var`, programs in `/usr`, home folders in `/home`, and `/proc` shows live kernel data. On an unknown server I look in `/etc` and `/var/log` first."

**Real-life example:** every branch of a bank has the same layout, so a transferred employee finds the cash counter at once.

### 11. Absolute or relative path: which one in scripts?

**Say:** "In scripts and cron jobs I use absolute paths, because the working directory there is not what you expect. Relative paths are fine when I work by hand."

**Real-life example:** "Flat 12, MG Road, Pune" works from anywhere (absolute). "Second left" depends on where you stand (relative).

### 12. Why `mkdir -p` in scripts?

**Say:** "`mkdir -p` makes scripts idempotent. `touch` is handy to create a marker file or test whether I can write to a directory."

**Real-life example:** "make sure the light is on" can be repeated safely; "press the switch" cannot.

### 13. How do you replace a live file safely?

**Say:** "`cp` duplicates, `mv` renames or moves. I use `cp -a` to keep ownership and permissions, and write to a temporary file then `mv` it into place, because a rename in one filesystem is atomic."

**Real-life example:** the new menu is printed completely, then swapped on the wall. Customers never see a half-written one.

### 14. How do you avoid disasters with rm?

**Say:** "Deletion is permanent, so I list with the same pattern first, quote variables and guard empty ones with `${VAR:?}`. If a needed file is gone, the answer is the backup, not a recovery tool."

**Real-life example:** a paper shredder. You check the pile before switching it on, not after.

### 15. Who expands wildcards, the shell or the command?

**Say:** "Globbing is done by the shell, not by the command. That is why I quote patterns for `find` and `grep`, so they receive the pattern itself."

**Real-life example:** an assistant replaces "all invoices" with the actual pile before handing it to you.

### 16. What is the difference between a hard link and a soft link?

**Say:** "A hard link is another name for the same inode, so data lives until the last name is removed. A soft link stores a path and breaks if the target goes. I would use soft links for release switching because rollback is one command."

**Real-life example:** hard link: one person with two names in the phone book. Soft link: a note saying "see page 12".

### 17. How do you find out what kind of file something is?

**Say:** "Linux does not rely on extensions. `file` looks at the content, `stat` shows metadata, and the first character in `ls -l` shows the type."

**Real-life example:** a customs officer opens the box; the label alone is not trusted.

### 18. What are /proc and /sys?

**Say:** "/proc and /sys are windows into the kernel, not files on disk. During an incident I read `/proc/PID/environ`, `limits` and `fd`, because they show what the process really uses, not what the configuration says."

**Real-life example:** the speedometer of a car. It is not a stored number; it shows the value at the moment you look.

### 19. How do you change directories safely in a script?

**Say:** "`cd -` returns to the last directory; pushd and popd keep a stack. In scripts I check that the directory change worked, or use a subshell, because a failed `cd` followed by `rm` is a classic disaster."

**Real-life example:** putting a bookmark in each book before you open the next, then going back one by one.

### 20. How do you read a very large log?

**Say:** "For large logs I use `less` or `tail`, not `cat`. For live debugging I use `tail -F` because it survives log rotation."

**Real-life example:** watching the live scoreboard instead of reading every ball of the match.

### 21. Two servers should be identical but behave differently. What do you do?

**Say:** "When one server differs, I diff configs and package versions instead of guessing. This drift is the reason teams use Ansible or Terraform."

**Real-life example:** spot-the-difference, solved by a machine in a second.

### 22. Do you use vi, and when?

**Say:** "I know enough vi to edit safely, because it exists on almost every server. But permanent changes should go through Git and automation, not hand edits."

**Real-life example:** knowing how to change a tyre: rarely needed, but nobody else is on the road at 2 a.m.

### 23. You do not remember an option. What do you do?

**Say:** "I do not memorise every option. I know what the tool can do and confirm flags with `man` or `--help`, then test on something harmless."

**Real-life example:** a pharmacist checks the leaflet, even for a familiar medicine.

### 24. Which editor do you use on a server?

**Say:** "I use vim on servers and VS Code locally. In scripts I write files with a here-document. I avoid editing production files by hand; the change goes through Git, so it can be reviewed and rolled back."

**Real-life example:** a pocket knife, a kitchen knife and a food processor all cut. You choose by where you are standing.

### 25. What is a patch, and what is a three-way merge?

**Say:** "A patch holds only the changed lines with some context. A three-way merge compares both versions with their common original, so it can combine changes and marks a conflict only where both sides changed the same lines. Git works like this."

**Real-life example:** the teacher returns a list of corrections, not a newly written essay.

## Part C: Shell and environment

### 26. What does 2>&1 mean?

**Say:** "`>` overwrites, `>>` appends, `2>` redirects errors, and `2>&1` sends stderr to wherever stdout points at that moment."

**Real-life example:** two pipes leave a kitchen: food and waste. You can send them to different places, or by mistake to the same one.

### 27. How does a pipe work?

**Say:** "A pipe connects stdout of one process to stdin of the next; they run at the same time. By default the exit code is the last command's, so in scripts I set `pipefail`."

**Real-life example:** an assembly line: each person does one small job and passes it on.

### 28. What are exit codes, and what does && do?

**Say:** "CI pipelines work on exit codes: zero passes, non-zero fails. `&&` continues only on success, `||` handles failure."

**Real-life example:** "if the exam is passed, then print the certificate" is very different from "do the exam; print the certificate".

### 29. What are environment variables?

**Say:** "Environment variables let one build run in every environment. They are inherited only by child processes and only when exported. I treat them as visible to anyone who can read the process, so real secrets belong in a secret manager."

**Real-life example:** one uniform for all staff; only the name badge changes per branch.

### 30. What is PATH? What does exit code 127 mean?

**Say:** "PATH is an ordered list of directories. Exit code 127 means not found, 126 means found but not executable. If the wrong version runs, `type -a python3` shows all matches in order."

**Real-life example:** looking for keys in the same three places in the same order.

### 31. What is the difference between .bashrc and .profile?

**Say:** "Login shells read the profile files, interactive non-login shells read `.bashrc`. Services read neither, so I configure them in the systemd unit."

**Real-life example:** your desk notes help you, not the night-shift guard.

### 32. Is shell history an audit log?

**Say:** "I use `Ctrl+R` and completion to avoid typing errors. History is useful but not an audit log, because users can edit it; for audits I use sudo logs or auditd."

**Real-life example:** your own diary versus the CCTV recording.

### 33. Single or double quotes?

**Say:** "Double quotes expand variables but prevent word splitting; single quotes are literal. I quote every variable by default."

**Real-life example:** putting papers in an envelope so they arrive as one packet.

### 34. What is the difference between bash and zsh? What is PS1?

**Say:** "PS1 controls the prompt; I show user, host and folder, and mark production clearly. I like zsh for interactive work, but write scripts for bash with an explicit shebang, because that is what the servers have."

**Real-life example:** the red floor in a factory. Nobody has to read a sign to know that this area is dangerous.

### 35. What is a subshell?

**Say:** "Round brackets start a subshell, so changes stay inside. Curly brackets group in the current shell, for example to run two steps after `||`."

**Real-life example:** a rehearsal room (subshell): you may move the furniture, the real stage does not change.

## Part D: Users and permissions

### 36. What is a UID, and why do services have their own users?

**Say:** "The kernel identifies users by UID, not by name. UID 0 is root. Services run as their own system users so that a compromised service has limited rights."

**Real-life example:** an employee number identifies you; two people may share a name.

### 37. What do you do when someone joins or leaves the team?

**Say:** "For a new joiner I create a personal account, add the right groups and install their SSH key. For a leaver I expire the account, kill sessions and check cron jobs and keys, before deleting. No shared accounts, because then nobody knows who did what."

**Real-life example:** on the last day the access card is cancelled first; the desk is cleared later.

### 38. How do you add a user to a group, and what is the trap?

**Say:** "I grant permissions to groups and put users into groups. I always use `usermod -aG`, because without `-a` it replaces the existing groups. Membership of the `docker` group is effectively root, so I treat it that way."

**Real-life example:** the hotel gives keys to "housekeeping", not to forty people one by one.

### 39. What is the difference between su and sudo?

**Say:** "I disable direct root login and use personal accounts with sudo, because it gives least privilege and an audit trail. Rules go in `/etc/sudoers.d` and are edited with `visudo`."

**Real-life example:** a bank employee signs for the vault key each time, instead of keeping it at home.

### 40. How do you reboot production servers safely?

**Say:** "I reboot in a rolling way: drain, reboot, verify, return, next. Before that I check that every service is enabled, so it starts again by itself."

**Real-life example:** a bank with two counters closes one at a time for repair.

### 41. What are /etc/skel and the effective UID?

**Say:** "`/etc/skel` is the template for new home folders, and `useradd -D` shows the defaults. Every process has a real and an effective UID; the kernel checks rights with the effective one, which is how SUID programs work."

**Real-life example:** a deputy signs with the director's authority (effective), but the log shows who held the pen (real).

### 42. Explain rwx on files and on directories.

**Say:** "Permissions are read, write, execute for owner, group and others. For directories, execute means passing through, so one parent without `x` blocks everything below it."

**Real-life example:** your room is open, but the building gate is locked. Nobody reaches the room.

### 43. What does chmod 755 mean, and why not 777?

**Say:** "Read is 4, write 2, execute 1. I give the smallest mode that works, and I fix ownership before I loosen permissions. 777 hides the problem and opens a security hole."

**Real-life example:** if one colleague cannot open the office, you give them a key. You do not remove the door.

### 44. When do you use chown?

**Say:** "Many permission problems are ownership problems. Each service has its own user, and I check owner and group before I touch the mode. Only root can give a file to another user."

**Real-life example:** a parcel with the wrong name on it. Correct the name; do not open all parcels.

### 45. What is umask?

**Say:** "umask lists the permissions to take away from new files. 022 gives 644 and 755; 027 hides files from others."

**Real-life example:** a company rule: "new documents are never visible to visitors", instead of remembering it for each document.

### 46. What are SUID, SGID and the sticky bit?

**Say:** "SUID lets `passwd` update `/etc/shadow` for a normal user. SGID on a directory keeps a common group for team folders. The sticky bit stops users deleting each other's files in `/tmp`."

**Real-life example:** SUID: a cashier may open the till with the manager's authority, but only through the cash register.

### 47. When do you use an ACL?

**Say:** "ACLs handle exceptions that owner, group and others cannot express. I use them rarely and document them, because people overlook the plus sign."

**Real-life example:** a guest list at the door, in addition to staff cards.

### 48. What is SELinux, and why not switch it off?

**Say:** "Standard permissions are discretionary: the owner decides. SELinux and AppArmor are mandatory access control: the system policy decides, also for root's processes. When permissions look right but access is denied, I check the audit log, fix the label or boolean, and leave it in enforcing mode."

**Real-life example:** your card opens the hospital door, but only the pharmacist may open the medicine room, even if a director asks.

## Part E: Text, search and archives

### 49. Which grep options do you use?

**Say:** "grep prints lines that match a pattern. I use `-i`, `-v`, `-c`, `-r` and `-A`/`-B` most. Exit code 0 means found, 1 means not found, which is useful in scripts."

**Real-life example:** Ctrl+F for a million lines and a thousand files at once.

### 50. What is a regular expression?

**Say:** "A regex describes a text pattern. I anchor it with `^` and `$`, escape dots, and test on sample lines before I use it in an alert."

**Real-life example:** "a Maharashtra number plate: MH, two digits, letters, four digits" describes millions of plates in one line.

### 51. What is sed good for?

**Say:** "sed edits text line by line without opening an editor, so it fits scripts and pipelines. I run it without `-i` first, look at the result, then write in place with a backup."

**Real-life example:** a school changes "2025" to "2026" on every form with one instruction to the printer.

### 52. grep, sed and awk: what is the difference?

**Say:** "grep finds lines, sed changes lines, awk works with fields and calculates. If I need a column, a condition on a number or a total, I use awk."

**Real-life example:** a spreadsheet for the terminal: pick columns, filter rows, sum at the bottom.

### 53. How do you get the top 10 IP addresses from a log?

**Say:** "`sort | uniq -c | sort -rn | head` is my standard top-N pipeline. `xargs` turns input lines into arguments, and I use `-print0` with `-0` so spaces in names are safe."

**Real-life example:** counting votes: sort the slips into piles, count each pile, put the biggest first.

### 54. How do you read JSON in a script?

**Say:** "For JSON I use `jq`, not grep, because it understands the structure. `-r` gives raw text without quotes for scripts."

**Real-life example:** asking for "the total on the invoice" instead of "whatever is on line 14".

### 55. What is the difference between join and paste?

**Say:** "join matches lines by a sorted key, paste only by position. split and cat cut and rebuild large files, and I verify the result with a checksum. strings shows text in binaries, which is also why secrets do not belong in code."

**Real-life example:** paste: two class lists laid side by side. join: matching them by roll number, so a missing pupil does not shift everybody.

### 56. How do you use find?

**Say:** "find walks the live filesystem and filters by name, type, size, time, owner or permission, then acts with `-exec` or `-delete`. I always run it once without the action."

**Real-life example:** a librarian who checks each shelf for "red books, older than ten years".

### 57. find or locate?

**Say:** "locate is fast because it reads an index; find is slower but always correct. For programs I use `command -v`, which is standard and works in scripts."

**Real-life example:** the printed phone book (locate) versus knocking on doors (find).

### 58. How do you create and check a tar archive?

**Say:** "tar bundles and keeps owners and permissions; gzip compresses. `-czf` creates, `-xzf` extracts, `-tzf` lists. A backup counts only after a restore test."

**Real-life example:** tar is the box, gzip is pressing the air out of the clothes.

### 59. gzip or zip?

**Say:** "For Linux to Linux I use tar with gzip or zstd; for Windows users zip. Compression costs CPU, so on a busy server I run it with `nice`."

**Real-life example:** vacuum bags save space, but packing them takes time.

### 60. What is the difference between scp and rsync?

**Say:** "Both run over SSH. scp is simple for one file. rsync transfers only differences, can resume and can mirror, so I use it for deployments, migrations and backups, after a dry run."

**Real-life example:** scp photocopies the whole book again. rsync replaces only the changed pages.

### 61. What is the difference between curl and wget?

**Say:** "wget is a downloader; curl is a client for calling and testing APIs, and it can download too. In automation I add `-f`, otherwise curl returns success for a 404 or 500."

**Real-life example:** check the seal on the parcel before you sign for it.

### 62. What is the difference between FTP and SFTP?

**Say:** "SFTP is file transfer inside SSH; it has nothing to do with the old FTP, which is unencrypted. For automation I use rsync or object storage, and for a partner an SFTP-only account in a chroot."

**Real-life example:** FTP is a postcard, SFTP a sealed envelope.

### 63. How do you find all SUID files, and what is ctime?

**Say:** "`-perm 4755` is an exact match, `-perm -4000` means at least this bit. `-exec ... +` passes many files at once, `\;` starts the command for each file. And ctime is the change of the inode, not the creation."

**Real-life example:** "find a red car with exactly four stickers" misses the red car with five.

## Part F: Processes and services

### 64. What is a zombie process?

**Say:** "ps is a snapshot, top is live. A zombie uses no CPU or memory, only a slot in the process table; the cure is the parent. Many processes in state D point to storage problems."

**Real-life example:** a zombie is a finished exam paper that the teacher never collected.

### 65. What is load average?

**Say:** "Load is the average number of tasks running or waiting, including tasks blocked on disk. I compare it with the core count and look at the trend: 8, 4, 2 is getting worse; 2, 4, 8 is recovering."

**Real-life example:** a supermarket: cores are the counters, load is everybody at the counters and in the queues.

### 66. What is the difference between kill and kill -9?

**Say:** "kill sends a signal. SIGTERM lets the process close files and finish requests; SIGKILL cannot be caught, so it is the last choice. Docker and Kubernetes do the same: TERM, a waiting time, then KILL."

**Real-life example:** asking a guest to leave and giving them time to take their coat, versus cutting the power.

### 67. How do you keep a job running after logout?

**Say:** "For one long manual job I use tmux or nohup. Anything that must always run is a systemd service, which restarts it after a crash or reboot."

**Real-life example:** a slow cooker keeps cooking after you leave the kitchen.

### 68. What is systemd? start or enable?

**Say:** "systemd is PID 1 and manages services as units. `start` is for now, `enable` is for boot. I run apps under their own user, with `Restart=on-failure`, and read their logs in the journal."

**Real-life example:** `start` is switching a lamp on. `enable` is setting the timer for every evening.

### 69. Where do you look for logs?

**Say:** "I check `systemctl status` and then `journalctl -u` for that time window. Logs need rotation, and on many servers they go to a central system such as Loki or ELK, because a dead server cannot show its logs."

**Real-life example:** the ship's log book: after an accident you read the entries of that hour.

### 70. How does cron work, and why does a job fail only in cron?

**Say:** "Cron has five time fields. I use absolute paths, redirect both streams, prevent overlap with `flock` and monitor for missing runs. systemd timers are an alternative with logs in the journal and catch-up after downtime."

**Real-life example:** an alarm clock. It rings on time, but does not check that you got up.

### 71. What are nice and ulimit?

**Say:** "nice changes CPU priority, and a normal user can only lower it. Limits for services belong in the systemd unit. If open files keep growing, raising the limit only delays the failure."

**Real-life example:** nice is letting others go first in the queue when you are not in a hurry.

### 72. What is the difference between cron and at?

**Say:** "at runs a job once, cron repeats, sleep only pauses. I use at as a safety net: before a risky firewall change I schedule the rollback in five minutes and cancel it when I am still connected."

**Real-life example:** cron is the daily alarm, at is a single reminder, sleep is waiting for the kettle.

### 73. What is the difference between a process and a thread?

**Say:** "A process has its own memory; threads share the memory of their process, so they are cheaper but one bad thread can crash all. New processes come from fork and exec. The scheduler shares the CPU between runnable tasks according to priority."

**Real-life example:** processes are separate restaurants, threads are cooks in the same kitchen. Cooks share the fridge, and one fire stops all of them.

## Part G: Packages and system

### 74. What does a package manager do?

**Say:** "apt and dnf resolve dependencies and verify signatures; dpkg and rpm work on single packages. In production I pin important versions, patch in stages and rebuild images instead of changing servers by hand."

**Real-life example:** ordering a cupboard with all screws included, versus receiving only the doors.

### 75. You log in to an unknown server. First commands?

**Say:** "On an unknown server I run os-release, uname, uptime, `free -h`, `df -h` and `systemctl --failed`. In one minute I know the version, the size and whether something is already broken."

**Real-life example:** a doctor checks age, pulse and temperature before asking questions.

### 76. free shows almost no free memory. Is that a problem?

**Say:** "Low 'free' memory is normal, because Linux caches files. I look at available memory and at swap activity over time."

**Real-life example:** an empty desk is wasted space; papers you can clear away quickly are no problem.

### 77. df and du show different numbers. Why?

**Say:** "df reads the filesystem, du adds up the files it can see. They differ when a deleted file is still open. If df shows free space but writes fail, I check inodes with `df -i`."

**Real-life example:** df is the hotel's register, du is counting guests in the corridors. A guest who "left" but still holds the room key keeps the room occupied.

### 78. Which process uses port 8080?

**Say:** "In Linux sockets and devices are handled like files, so `lsof` answers both 'who holds this file' and 'who holds this port'."

**Real-life example:** the library card shows who has the book right now.

### 79. Why should all servers use UTC and NTP?

**Say:** "All servers run on UTC and synchronise with NTP, usually chrony or systemd-timesyncd. People see local time in the application. Wrong clocks break TLS, tokens, clusters and every incident timeline."

**Real-life example:** an airline plans in one world time and prints local time on your ticket.

### 80. What is a kernel module?

**Say:** "Modules extend the kernel without a reboot. modprobe loads one with its dependencies; for a permanent setting I use modules-load.d. udev reacts to hardware events and creates device nodes with stable names."

**Real-life example:** a workshop takes a special tool out of the cupboard only when a customer needs it.

### 81. How do you handle package dependencies?

**Say:** "dpkg and rpm install a single file and stop when a dependency is missing; apt, dnf and zypper resolve dependencies from signed repositories. Before I remove something I simulate it and check the reverse dependencies."

**Real-life example:** you take one brick out of a wall only after checking what rests on it.

### 82. Which programs do you know for daily work on Linux?

**Say:** "I can work on a Linux desktop: Firefox, LibreOffice, VS Code, GIMP. More important for servers: many of these tasks have a command-line tool such as ffmpeg or ImageMagick, and that can be automated."

**Real-life example:** a sewing machine at home and a machine in a factory: same job, but only one runs without you.

## Part H: Networking and SSH

### 83. What is the difference between 127.0.0.1 and 0.0.0.0?

**Say:** "The IP finds the machine, the port finds the service. 127.0.0.1 is reachable only locally; 0.0.0.0 means all interfaces."

**Real-life example:** IP is the building address, the port is the flat number.

### 84. ifconfig or ip?

**Say:** "I use `ip` and `ss` from iproute2 instead of ifconfig and netstat, which are deprecated. Changes with `ip` are lost at reboot; permanent ones go into netplan or NetworkManager."

**Real-life example:** changing the sign on your door with chalk versus with the building office.

### 85. How does traceroute work?

**Say:** "ping tests reachability and latency with ICMP. traceroute raises the TTL step by step, so each router on the path reveals itself. mtr combines both continuously."

**Real-life example:** parcel tracking: you see each station and where it waited.

### 86. DNS is correct, but the app connects to the old server. Why?

**Say:** "dig shows the DNS answer with TTL and the server that gave it. If DNS is right but the app connects elsewhere, I check `/etc/hosts` with `getent`, and caches."

**Real-life example:** your friend moved, but your old contact list still has the previous address.

### 87. How do you check whether a port is open?

**Say:** "`ss -ltnp` on the server shows what listens; `nc -zv` from the client shows whether the port is reachable. Refused means no listener, timeout means something is dropping packets."

**Real-life example:** refused: someone opens and says "nobody by that name". Timeout: you ring and nothing happens, because the gate is locked.

### 88. How do you find the reason for a 502?

**Say:** "curl is my first tool for APIs: status, headers, timing. I test layer by layer: the app directly, then through Nginx, then through the load balancer. The first one that fails is the place to look."

**Real-life example:** with no water in the kitchen you check the tap, then the pipe, then the main valve.

### 89. How do you set up a firewall?

**Say:** "I deny by default, open only what is needed and restrict the source. In the cloud I check both the security group and the host firewall, because a packet must pass both."

**Real-life example:** the gate guard (security group) and the lock on your own door (host firewall).

### 90. When do you use tcpdump?

**Say:** "When logs are not enough I capture with tcpdump, filtered by host and port and with a packet limit, because a capture can be huge and may contain private data."

**Real-life example:** the camera at the door ends the discussion about whether the parcel came.

### 91. What is CIDR? Explain NAT and DHCP.

**Say:** "Classes are history; today we use CIDR. A /24 has 256 addresses and 254 usable hosts, a /26 has 62. DHCP hands out addresses, NAT lets private machines reach the internet through one public address, and IPv6 removes the shortage with 128 bits."

**Real-life example:** NAT is a company with one phone number: the switchboard remembers who made the call and passes the answer back.

### 92. How do you set a permanent IP address?

**Say:** "`ip addr add` lasts until the reboot. For permanent settings I use nmcli on Red Hat systems and netplan on Ubuntu, where `netplan try` rolls back by itself. In the cloud the address comes by DHCP from the provider, so I change it there, not in the server."

**Real-life example:** you change the lock with the door open, not from outside with the only key inside.

### 93. How does SSH key login work?

**Say:** "SSH encrypts the connection and authenticates with a key pair. The server keeps the public key in `authorized_keys`; the client proves it has the private key by a signature, and the private key is never sent."

**Real-life example:** you hand out open padlocks to anyone. Only you have the key that opens them.

### 94. How do you reach a server without a public IP?

**Say:** "Private servers are reached through a bastion with ProxyJump, and I use local port forwarding for databases. On AWS, Session Manager can replace open SSH ports completely."

**Real-life example:** visitors enter through one reception desk; there are no doors from the street to each office.

### 95. SSH does not connect. What do you check?

**Say:** "Timeout points to the network, refused to the service, 'permission denied' to user, key or file modes. `ssh -v` shows which keys were tried, and the server's auth log shows the reason."

**Real-life example:** no road, a closed door, or the wrong key: three different problems.

### 96. How do you harden SSH?

**Say:** "I disable root and password login, limit users and source addresses, and validate with `sshd -t`. Changing the port reduces noise in the logs, but it is not security."

**Real-life example:** before you change the lock, test the new key while the door is still open.

## Part I: Storage

### 97. How do you add a new disk?

**Say:** "Attach, check with `lsblk`, create a filesystem, mount, and add it to `/etc/fstab` by UUID, because device names can change after a reboot."

**Real-life example:** a new cupboard: you build shelves (filesystem), give it a place (mount), and write it in the floor plan (fstab).

### 98. What can go wrong with /etc/fstab?

**Say:** "A wrong fstab line can drop the server into emergency mode. I use UUIDs, `nofail` for data disks, and test with `mount -a` before any reboot."

**Real-life example:** you check the parachute on the ground.

### 99. What is LVM, and why use it?

**Say:** "Physical volumes form a volume group, and logical volumes are cut from it. The benefit is online growth across disks. The sequence is pvcreate, vgcreate, lvcreate, mkfs, mount; to grow, vgextend if needed and `lvextend -r`."

**Real-life example:** several water tanks connected to one system. You add a tank without changing the taps.

### 100. You resized the cloud volume, but the disk is still full. Why?

**Say:** "Resizing the cloud volume only changes the block device. I still extend the partition with growpart and the filesystem with resize2fs or xfs_growfs, all online."

**Real-life example:** you bought the land next door. You still have to move the fence and plant the garden.

### 101. What is swap?

**Say:** "Swap is a safety net on disk. Constant swapping means there is too little memory or a leak. Kubernetes nodes traditionally run without swap."

**Real-life example:** a storage room in the basement: fine for things you rarely need, bad for the cooking spoon.

### 102. Block, file or object storage?

**Say:** "Block storage belongs to one machine and is fast, file storage is shared, and object storage is accessed over HTTP and scales best for uploads and backups. App servers should keep no state on local disk."

**Real-life example:** your own drawer, the shared office cupboard, and a parcel warehouse with numbered boxes.

### 103. Which filesystem do you choose, and what happens if you mount over a full folder?

**Say:** "I use ext4 or XFS for normal servers. XFS cannot shrink. A mount over a non-empty folder hides the old files, which explains some full disks that du cannot find, so scripts should test with `mountpoint`."

**Real-life example:** a carpet over a floor hatch. The cellar still exists, you just do not see it.

### 104. What is NFS?

**Say:** "NFS shares a folder between Linux machines; the client mounts it like a disk. I restrict exports to the subnet, keep root squash on, use `_netdev` and `nofail` in fstab, and keep the UIDs the same. For uploads of a web application I prefer object storage."

**Real-life example:** a shared cupboard in the corridor. Everybody uses it, and if it is locked, everybody waits.

### 105. What is dd used for?

**Say:** "dd makes a bit-for-bit copy: USB sticks, disk images, boot sectors. There is no confirmation, so I verify the target with lsblk. For backups of files I use rsync or snapshots."

**Real-life example:** a photocopier that also copies the empty pages, and prints on whatever paper lies in the tray, even your contract.

## Part J: Scripting and incidents

### 106. How do you start a Bash script, and why?

**Say:** "I start with a bash shebang and `set -euo pipefail`, quote variables, and run shellcheck in CI. If a script grows over about a hundred lines, I consider Python."

**Real-life example:** a machine with an emergency stop: at the first fault it stops, instead of damaging the next hundred pieces.

### 107. What makes a script safe for a team?

**Say:** "Scripts for a team validate their input, print a usage line to stderr and return a clear exit code, because CI and cron only see the exit code."

**Real-life example:** a cash machine asks for the amount and confirms. It does not guess.

### 108. How do you monitor disk space?

**Say:** "I can write this check as a script run by cron, and it is good practice. For production I would choose a monitoring system with alert rules, because it also keeps history and notices when a server is silent."

**Real-life example:** a fuel light at a quarter of the tank, not when the car stops.

### 109. How do you write a reliable backup script?

**Say:** "My backup script checks the archive, renames it only when complete and removes old ones last. I follow 3-2-1: three copies, two media, one in another place, and I test restores."

**Real-life example:** you keep the old passport until the new one is in your hand.

### 110. How do you deploy with rollback?

**Say:** "A deployment is finished when the health check passes, not when the files are copied. If it fails, the script returns to the previous release by itself and exits non-zero so the pipeline turns red."

**Real-life example:** when a new recipe goes wrong, the restaurant serves the old dish and tests in the kitchen.

### 111. Production has a problem. How do you proceed?

**Say:** "First impact and recent changes, then read-only checks from the network inward. I restore service first, usually by rollback, and look for the root cause after. Then I add an alert or a test so it does not repeat."

**Real-life example:** a doctor stops the bleeding first and discusses the cause later.

### 112. The website is down. Go.

**Say:** "I follow the request: DNS, port, HTTP status, web server, application, database, and stop at the first layer that fails. That is faster than guessing."

**Real-life example:** the light is off: bulb, switch, fuse, street. In this order.

### 113. No space left on device. What do you do?

**Say:** "df for the filesystem, du to go down, lsof for deleted open files, `df -i` for inodes. Then rotation and an alert, so it is not the same incident next month."

**Real-life example:** emptying one bin helps today; a weekly collection solves it.

### 114. The server is slow. How do you find out why?

**Say:** "I check the four resources: CPU, memory, disk, network. If none is busy, the process is waiting on a dependency, so I look at the database and external calls."

**Real-life example:** a cook who stands still is not slow. The vegetables have not arrived.

### 115. The app is killed again and again. Why?

**Say:** "When memory runs out the kernel kills a process with a high score, usually the largest. I confirm it in the kernel log, then decide whether it is a leak, a wrong limit or real growth."

**Real-life example:** a lift with too many people: someone must get out, normally the one with the biggest luggage.

### 116. A server was hacked. What now?

**Say:** "Isolate, preserve evidence, inform, rotate credentials, rebuild from a trusted image, and close the entry point. I do not trust a compromised machine after cleaning it."

**Real-life example:** after a burglary you call the police before tidying up, and you change the locks.

### 117. What do you do when you do not know the reason?

**Say:** "The error message, the service log and one comparison with a healthy server solve most cases. I say what I would check first and why, even if I do not know the answer."

**Real-life example:** an experienced mechanic listens to the engine before opening it.

### 118. Tell me about an incident.

**Say:** "For a story I use: situation, what I checked, what I did, result, what I changed so it cannot repeat. And I say honestly what I would do differently."

**Real-life example:** aviation became safe because every accident changed a rule, not only a pilot.

## Part K: Command round (write it, then compare)

### 119. Show the 5 largest files under /var that are bigger than 100 MB.

```bash
sudo find /var -xdev -type f -size +100M -printf '%s %p\n' | sort -rn | head -n 5
```

### 120. Count the 5xx answers in an Nginx access log (status is column 9).

```bash
awk '$9 ~ /^5/ {n++} END {print n+0}' /var/log/nginx/access.log
```

### 121. Top 10 client IPs in the same log.

```bash
awk '{print $1}' /var/log/nginx/access.log | sort | uniq -c | sort -rn | head
```

### 122. Replace db-old with db-new in all .conf files below the current folder, with backups.

```bash
grep -rl --include='*.conf' 'db-old' . | xargs -r sed -i.bak 's/db-old/db-new/g'
```

### 123. Delete .log files older than 30 days in /srv/shop/logs. What do you run first?

```bash
find /srv/shop/logs -type f -name '*.log' -mtime +30          # first: only look
find /srv/shop/logs -type f -name '*.log' -mtime +30 -delete
```

### 124. Print the names of all users who can log in with a shell.

```bash
awk -F: '$7 !~ /(nologin|false|sync)$/ {print $1}' /etc/passwd
```

### 125. Show lines 200 to 220 of a file.

```bash
sed -n '200,220p' app.log
```

### 126. Run backup.sh every day at 02:30, with a log and without overlap.

```text
30 2 * * * flock -n /run/lock/backup.lock /usr/local/bin/backup.sh >> /var/log/backup.log 2>&1
```

### 127. Make a shared folder where new files always belong to the group content.

```bash
sudo mkdir -p /srv/content
sudo chgrp content /srv/content
sudo chmod 2775 /srv/content
```

### 128. Wait up to 20 seconds until the app is healthy, else fail.

```bash
for i in {1..10}; do
  curl -fsS --max-time 2 http://localhost:3000/health > /dev/null && exit 0
  sleep 2
done
exit 1
```

### 129. Check a list of servers and print only those without an answer on port 443.

```bash
while IFS= read -r host; do
  nc -z -w 3 "$host" 443 < /dev/null || echo "$host"
done < servers.txt
```

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Introduction to Linux](https://youtu.be/sWbUDq4S6Y8) by freeCodeCamp.org, [Linux For DevOps In One Shot (Hindi)](https://youtu.be/e01GGTKmtpc) by TrainWithShubham, and [Introduction to Linux & Terminal Commands](https://youtu.be/iwolPf6kN-k) by Kunal Kushwaha, with corrections and additions.

</div>
