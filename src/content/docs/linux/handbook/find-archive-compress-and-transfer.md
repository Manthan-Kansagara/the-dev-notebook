---
title: "Find, Archive, Compress and Transfer"
description: "tar packs many files into one. gzip, xz or zstd makes it smaller."
head: [{"tag":"title","content":"Find, Archive, Compress and Transfer | Linux notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"8. Find, Archive, Compress and Transfer","order":8}
---

<nav class="doc-tabs" aria-label="Linux documents" data-pagefind-ignore><a href="/linux/handbook/" aria-current="true">Handbook</a><a href="/linux/interview/">Interview</a><a href="/linux/visual/">Visual guide</a><a href="/linux/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Ubuntu 26.04 and the Red Hat family</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Linux_Learning_Handbook.pdf">Handbook PDF</a></p>

## 8.1 find

```text
find  WHERE   CONDITIONS            ACTION
find  /var/log -name '*.gz' -mtime +30   -delete
```

```console
$ mkdir -p logs/old && touch logs/app.log logs/old/a.gz && touch -d '40 days ago' logs/old/b.gz
$ find logs -type f -name '*.gz' | sort
logs/old/a.gz
logs/old/b.gz
$ find logs -name '*.gz' -mtime +30
logs/old/b.gz
$ find logs -name '*.gz' -mtime +30 -delete && find logs -type f | wc -l
2
```

| Command | When your team needs it |
|---|---|
| `find / -xdev -type f -size +500M` | Disk full: which big files? |
| `find /etc -mmin -60 -type f` | What changed in the last hour? |
| `find . -iname '*invoice*'` | Name known only roughly |
| `find /srv -user root -type f` | Files left by a wrong `sudo` |
| `find . -type d -empty` | Clean empty folders |
| `find . -name '*.sh' -exec chmod +x {} +` | Do something with each result |
| `find / -xdev -perm -4000` | SUID audit |

`-mtime +30` older than 30 days, `-7` newer than 7 days. `-xdev` stays on one filesystem.

**Trap:** Order matters: `find /data -delete -name '*.tmp'` deletes **everything**. Put `-delete` last.

> **At work:** Old logs must be removed every night.
> 
> **Do:** use `logrotate` for logs. For other files, run `find` without `-delete`, read the list, then add it.
> 
> **Not this:** a new `find / ... -delete` straight into cron.

**Say:** "find walks the live filesystem and filters by name, type, size, time, owner or permission, then acts with `-exec` or `-delete`. I always run it once without the action."

**Real-life example:** a librarian who checks each shelf for "red books, older than ten years".

## 8.2 locate, which, whereis

| Command | Searches | When your team needs it |
|---|---|---|
| `find` | The disk, live | Exact, slower |
| `locate nginx.conf` | A database, updated about daily | Instant; may be out of date (`sudo updatedb`) |
| `command -v node`, `which node` | `PATH` | Which program will run? |
| `type -a python3` | Aliases, built-ins and `PATH` | Two versions installed |
| `whereis nginx` | Program, manual, source | Where was it installed? |

> **At work:** `java -version` shows 17, the app needs 21, and 21 is installed.
> 
> **Do:** `type -a java`, `readlink -f "$(command -v java)"`, then `sudo update-alternatives --config java`.
> 
> **Not this:** uninstall 17 before you know which other app needs it.

**Say:** "locate is fast because it reads an index; find is slower but always correct. For programs I use `command -v`, which is standard and works in scripts."

**Real-life example:** the printed phone book (locate) versus knocking on doors (find).

## 8.3 tar

:::tip[In simple words]
`tar` packs many files into one. `gzip`, `xz` or `zstd` makes it smaller.
:::

```console
$ mkdir -p site && echo "<h1>Shop</h1>" > site/index.html
$ tar -czf site.tar.gz site
$ tar -tzf site.tar.gz
site/
site/index.html
$ mkdir restore && tar -xzf site.tar.gz -C restore
$ cat restore/site/index.html
<h1>Shop</h1>
```

| Letter | Meaning | Letter | Meaning |
|---|---|---|---|
| `c` | Create | `z` | gzip |
| `x` | Extract | `j` | bzip2 |
| `t` | List | `J` | xz |
| `v` | Show names | `C` | Go to this directory first |
| `f` | **File name follows** | `p` | Keep permissions |

**Correction (PDF):** The notes say `f` is "forcefully". It means **file**: the archive name comes directly after it. So `-czf name` works and `-cfz name` creates a file called `z`.

> **At work:** Before a risky upgrade you back up the app folder.
> 
> **Do:** `tar -czf /backup/shop-$(date +%F).tar.gz -C /srv shop`, then **test** it with `tar -tzf`, and copy it to another machine.
> 
> **Not this:** keep the only backup on the same disk, or trust an archive nobody has ever restored.

> **At work:** You receive an archive from outside.
> 
> **Do:** list with `-t` first and extract in an empty folder.
> 
> **Not this:** extract in `/` or in your home. A "tarbomb" spreads hundreds of files around.

**Say:** "tar bundles and keeps owners and permissions; gzip compresses. `-czf` creates, `-xzf` extracts, `-tzf` lists. A backup counts only after a restore test."

**Real-life example:** tar is the box, gzip is pressing the air out of the clothes.

## 8.4 gzip, zip, xz: which one

| Tool | Many files? | Notes | Use at work |
|---|---|---|---|
| `gzip` / `gunzip` | No, one file | Fast, everywhere; **replaces** the original (`-k` keeps) | Logs |
| `xz` | No | Small result, slow | Downloads made once, used often |
| `zstd` | No | Fast and small | Modern backups |
| `zip` / `unzip` | Yes | Known by Windows; may lose Linux owners | Files for a customer |

```console
$ seq 1 2000 > data.txt && gzip -k data.txt && ls data.txt*
data.txt
data.txt.gz
$ zcat data.txt.gz | tail -n 1
2000
$ zip -qr site.zip site && unzip -Z1 site.zip
site/
site/index.html
```

> **At work:** Finance uses Windows and needs last month's reports.
> 
> **Do:** `zip -r reports.zip reports/`.
> 
> **Not this:** send `.tar.xz` and then explain it on the phone.

**Say:** "For Linux to Linux I use tar with gzip or zstd; for Windows users zip. Compression costs CPU, so on a busy server I run it with `nice`."

**Real-life example:** vacuum bags save space, but packing them takes time.

## 8.5 Copy between machines: scp and rsync

```bash
# local file to server (path after the colon)
scp -i ~/.ssh/shop.pem report.csv ubuntu@web-01:/tmp/

# server to local
scp ubuntu@web-01:/var/log/shop/app.log ./

# rsync: preview, then run
rsync -avzn --delete ./dist/ ubuntu@web-01:/srv/shop/public/
rsync -avz  --delete ./dist/ ubuntu@web-01:/srv/shop/public/
```

| | `scp` | `rsync` |
|---|---|---|
| Copies | Everything, each time | Only what changed |
| After a broken connection | Starts again | Continues with `--partial` |
| Mirror, delete extra files | No | `--delete` |
| Preview | No | `-n` |
| Good for | One small file | Folders, repeated copies, backups |

```console
$ mkdir -p src dst && echo 1 > src/a && echo 2 > src/b && echo old > dst/z
$ rsync -a --delete src/ dst/ && ls dst
a
b
$ rsync -a src dst && ls dst
a
b
src
```

**Trap: the slash.** `src/` copies the **contents**; `src` copies the **folder itself**.

> **At work:** The 200 GB image folder must move to a new server with little downtime.
> 
> **Do:** `rsync -a` while the site is running (hours), then stop writes and run it again (minutes), then switch.
> 
> **Not this:** `scp -r` during the downtime.

> **At work:** You add `--delete` to a deployment.
> 
> **Do:** run with `-n` first and read every `deleting` line. If source and destination are swapped, or the source is empty, you wipe the target.

**Say:** "Both run over SSH. scp is simple for one file. rsync transfers only differences, can resume and can mirror, so I use it for deployments, migrations and backups, after a dry run."

**Real-life example:** scp photocopies the whole book again. rsync replaces only the changed pages.

## 8.6 Download: curl and wget

| Command | When your team needs it |
|---|---|
| `wget URL` | Save a file |
| `wget -c URL` | Continue a broken download |
| `curl -fLO URL` | Save; follow redirects; fail on HTTP errors |
| `curl -fsS localhost:8080/health` | Health check in a script |
| `curl -I URL` | Headers only |

```bash
curl -fLO https://example.com/tool.tar.gz
curl -fLO https://example.com/tool.tar.gz.sha256
sha256sum -c tool.tar.gz.sha256 && tar -xzf tool.tar.gz
```

> **At work:** A Dockerfile downloads a tool. One day the site answers with an error page, `curl` saves the HTML, and the build fails much later with a strange message.
> 
> **Do:** `curl -fL` plus a checksum. The build stops at the right line.
> 
> **Not this:** `curl URL | sudo bash` from a site you have not checked.

**Say:** "wget is a downloader; curl is a client for calling and testing APIs, and it can download too. In automation I add `-f`, otherwise curl returns success for a 404 or 500."

**Real-life example:** check the seal on the parcel before you sign for it.

## 8.7 More ways to move files: sftp, wget options, text browsers

| Tool | When your team needs it |
|---|---|
| `sftp asha@web-01` | Browse and copy by hand: `ls`, `cd`, `get`, `put`, `lcd`, `bye` |
| FileZilla, WinSCP | The same with a window; choose **SFTP**, not FTP |
| `ftp` | Old, sends the password as readable text. Avoid |
| `wget -c URL` | Continue a broken download |
| `wget -i urls.txt` | Download a list |
| `wget -r -np URL` | A folder of a site, without going up |
| `w3m URL`, `lynx`, `links` | Read a page in the terminal |

**PDF correction (repository, handwritten notes).** `wget -o myfile.pdf URL` is wrong. Small `-o` writes the **log** to that file. The name of the download is capital **`-O`**. In `curl` it is the other way round: small `-o` names the file.

> **At work:** A supplier must upload product pictures once a week, and nothing else.
> 
> **Do:** an own user, locked to one folder and SFTP only: `ForceCommand internal-sftp` and `ChrootDirectory` in a `Match User` block of `sshd_config`.
> 
> **Not this:** an FTP server, or a normal SSH login for a stranger.

> **At work:** An internal page opens on your laptop, but the app server "cannot reach it".
> 
> **Do:** test **from that server**: `curl -I http://wiki.internal`, or `w3m` to read the page.
> 
> **Not this:** trust the test from your laptop. It uses another network and another DNS.

**Say:** "SFTP is file transfer inside SSH; it has nothing to do with the old FTP, which is unencrypted. For automation I use rsync or object storage, and for a partner an SFTP-only account in a chroot."

**Real-life example:** FTP is a postcard, SFTP a sealed envelope.

## 8.8 find in depth: time, exact permission, ask first

```console
$ mkdir -p ~/f && cd ~/f && touch new.txt && touch -d '3 days ago' old.txt
$ find . -type f -newer old.txt
./new.txt
$ find . -type f -mmin -20
./new.txt
$ find . -type f ! -name 'old*'
./new.txt
$ find . -maxdepth 1 -type f \( -name '*.txt' -o -name '*.md' \) | wc -l
2
$ chmod 4755 new.txt && chmod 4750 old.txt
$ find . -perm 4755
./new.txt
$ find . -perm -4000 | wc -l
2
```

| Condition | Meaning |
|---|---|
| `-mtime`, `-atime`, `-ctime` | Content changed, read, **metadata** changed (days). `-mmin` and so on: minutes |
| `-newer file` | Changed after that file |
| `-empty`, `-size +1k`, `-size -10M` | Size |
| `-user shop`, `-group testers` | Owner |
| `!`, `-o`, `\( \)` | Not, or, group |
| `-exec cmd {} \;` | Once per file. With `+`: many files in one call, faster |
| `-ok cmd {} \;` | The same, but asks each time |

`ctime` is **not** the creation time. It changes with `chmod` and `chown` too.

**Correction (PDF):** It searches SUID files with `find / -perm 4755`. That matches **exactly** 4755 and misses a file with 4750 or 4711, as above. For an audit use `-perm -4000` (SUID), `-perm -2000` (SGID), `-perm -1000` (sticky).

`locate` leaves out some places on purpose. The list is in `/etc/updatedb.conf` (`PRUNEPATHS`, `PRUNEFS`): `/tmp`, for example.

> **At work:** "Something changed after the deployment at 14:00, but nobody knows what."
> 
> **Do:** `sudo find /etc /srv/shop -type f -newermt '2026-12-25 14:00'`.
> 
> **Not this:** look at each folder with `ls`.

**Say:** "`-perm 4755` is an exact match, `-perm -4000` means at least this bit. `-exec ... +` passes many files at once, `\;` starts the command for each file. And ctime is the change of the inode, not the creation."

**Real-life example:** "find a red car with exactly four stickers" misses the red car with five.

## 8.9 Test yourself

1. Files over 1 GB on this filesystem? — `find / -xdev -type f -size +1G`.
2. List a `.tar.gz` without extracting? — `tar -tzf`.
3. What does `f` mean in `tar -czf`? — File: the archive name follows.
4. `rsync src dst` and `rsync src/ dst`: difference? — The folder versus its contents.
5. Why `curl -f`? — HTTP errors become a failing exit code.
6. Name the output file in wget and in curl? — `wget -O`, `curl -o`.
7. All SUID files: `-perm 4755` or `-perm -4000`? — `-perm -4000`.

*Sources: TrainWithShubham 3:08-3:37 · freeCodeCamp ch. 7, 10, 14 · Kunal Kushwaha 0:57-1:04, 1:30, 1:35 · **PDF:** Find, Archive File in Linux*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Introduction to Linux](https://youtu.be/sWbUDq4S6Y8) by freeCodeCamp.org, [Linux For DevOps In One Shot (Hindi)](https://youtu.be/e01GGTKmtpc) by TrainWithShubham, and [Introduction to Linux & Terminal Commands](https://youtu.be/iwolPf6kN-k) by Kunal Kushwaha, with corrections and additions.

</div>
