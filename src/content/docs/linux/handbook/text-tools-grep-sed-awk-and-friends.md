---
title: "Text Tools: grep, sed, awk and Friends"
description: "awk sees each line as columns: $1, $2, … $NF is the last, $0 the whole line, NR the line number."
head: [{"tag":"title","content":"Text Tools: grep, sed, awk and Friends | Linux notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"7. Text Tools: grep, sed, awk and Friends","order":7}
---

<nav class="doc-tabs" aria-label="Linux documents" data-pagefind-ignore><a href="/linux/handbook/" aria-current="true">Handbook</a><a href="/linux/interview/">Interview</a><a href="/linux/visual/">Visual guide</a><a href="/linux/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Ubuntu 26.04 and the Red Hat family</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Linux_Learning_Handbook.pdf">Handbook PDF</a></p>

**The log used in this chapter.** Every example runs on this file:

```console
$ cat > app.log <<'EOF'
> 2026-12-25 08:52:10 INFO  user=asha  path=/login    status=200 ms=45
> 2026-12-25 08:53:01 ERROR user=ravi  path=/checkout status=500 ms=3012
> 2026-12-25 08:53:20 INFO  user=meera path=/cart     status=200 ms=80
> 2026-12-25 08:53:45 ERROR user=ravi  path=/checkout status=500 ms=2950
> 2026-12-25 08:54:02 WARN  user=imran path=/login    status=401 ms=30
> EOF
$ wc -l < app.log
5
```

## 7.1 grep: find lines

```console
$ grep -c ERROR app.log
2
$ grep -in warn app.log
5:2026-12-25 08:54:02 WARN  user=imran path=/login    status=401 ms=30
$ grep -o 'user=[a-z]*' app.log | sort -u
user=asha
user=imran
user=meera
user=ravi
```

| Command | When your team needs it |
|---|---|
| `grep -i error app.log` | Ignore upper and lower case |
| `grep -v DEBUG` | Hide noise |
| `grep -c` / `-n` | Count matching lines / show line numbers |
| `grep -rn "old-api.example" src/` | Who still uses the old URL? |
| `grep -rl TODO .` | File names only |
| `grep -A 5 -B 2 Exception` | Lines after and before: the stack trace |
| `grep -E '50[0-9]'` | Extended regular expression |
| `grep -F 'a.b[0]'` | Plain text, no special characters |
| `grep -w cat` | Whole word |
| `grep -q ready file && ...` | In scripts: only the exit code |

> **At work:** Checkout fails for some customers since 08:53.
> 
> **Do:** `grep ERROR app.log | grep checkout`, take one request ID or user, then grep that ID in the logs of every service.
> 
> **Not this:** scroll through the log and hope to see it.

**Say:** "grep prints lines that match a pattern. I use `-i`, `-v`, `-c`, `-r` and `-A`/`-B` most. Exit code 0 means found, 1 means not found, which is useful in scripts."

**Real-life example:** Ctrl+F for a million lines and a thousand files at once.

## 7.2 Regular expressions

| Symbol | Means | Example |
|---|---|---|
| `^` `$` | Start, end of line | `^2026`, `ms=45$` |
| `.` | Any one character | `h.t` |
| `*` `+` `?` | 0 or more, 1 or more, 0 or 1 | `ab*`, `[0-9]+` |
| `[abc]` `[^abc]` | One of, none of | `[0-9]` |
| `{3}` `{2,4}` | Repeat | `[0-9]{3}` |
| `(a\|b)` | Either | `(ERROR\|WARN)` |
| `\.` | A real dot | `10\.0\.0\.5` |

With `grep`, use `-E` so that `+ ? { } ( ) |` work without a backslash.

```console
$ grep -cE 'status=(4|5)[0-9]{2}' app.log
3
$ grep -E 'ms=[0-9]{4,}$' app.log | grep -o 'ms=.*'
ms=3012
ms=2950
```

**Trap:** Wildcards are not regular expressions. In the shell `*` means "anything"; in a regex it means "repeat the previous character".

> **At work:** Block one bad address, `10.0.0.5`, found in a log.
> 
> **Do:** `grep -wF '10.0.0.5'`: `-F` takes the dots literally, `-w` accepts only the whole address.
> 
> **Not this:** `grep 10.0.0.5`. It also matches `10.0.0.51` and `10a0b0c5`, and you block an innocent customer.

**Say:** "A regex describes a text pattern. I anchor it with `^` and `$`, escape dots, and test on sample lines before I use it in an alert."

**Real-life example:** "a Maharashtra number plate: MH, two digits, letters, four digits" describes millions of plates in one line.

## 7.3 sed: edit a stream

```console
$ sed -n '2p' app.log | cut -c1-25
2026-12-25 08:53:01 ERROR
$ sed 's/status=500/status=FAIL/' app.log | grep -c FAIL
2
$ printf 'host=old-db\n#debug=1\nport=5432\n' > db.conf
$ sed -i.bak 's/^host=.*/host=new-db/; /^#/d' db.conf
$ cat db.conf
host=new-db
port=5432
```

| Command | When your team needs it |
|---|---|
| `sed 's/a/b/g'` | Replace all on each line; result on screen |
| `sed -i.bak 's/a/b/g' f` | Change the file, keep `f.bak` |
| `sed 's#/old/path#/new/path#'` | Other separator when text has `/` |
| `sed -n '100,120p' f` | Show the lines named in an error message |
| `sed -n '/08:53/,/08:54/p' f` | From one pattern to the next |
| `sed '/^$/d; /^#/d' f` | Config without comments and blank lines |

**Trap:** Without `g`, only the first match **on each line** is replaced. On macOS, `sed -i` needs an argument: `sed -i ''`.

> **At work:** The database moves to a new host, and 14 config files name the old one.
> 
> **Do:** preview with `grep -rl old-db conf/`, then `grep -rl old-db conf/ | xargs sed -i.bak 's/old-db/new-db/g'`, and check with `diff`.
> 
> **Not this:** open 14 files by hand, or run `-i` without backup or Git.

**Say:** "sed edits text line by line without opening an editor, so it fits scripts and pipelines. I run it without `-i` first, look at the result, then write in place with a backup."

**Real-life example:** a school changes "2025" to "2026" on every form with one instruction to the printer.

## 7.4 awk: columns, conditions and totals

:::tip[In simple words]
awk sees each line as columns: `$1`, `$2`, … `$NF` is the last, `$0` the whole line, `NR` the line number.
:::

```text
awk 'condition { action } END { final action }' file
```

```console
$ awk '{print $2, $3}' app.log | head -n 2
08:52:10 INFO
08:53:01 ERROR
$ awk '$3 == "ERROR" {n++} END {print "errors:", n}' app.log
errors: 2
$ awk '$2 >= "08:53:00" && $2 < "08:54:00"' app.log | wc -l
3
$ awk -F'ms=' '{sum += $2} END {printf "average %.0f ms\n", sum/NR}' app.log
average 1223 ms
$ awk '{count[$3]++} END {for (l in count) print l, count[l]}' app.log | sort
ERROR 2
INFO 2
WARN 1
```

| Command | When your team needs it |
|---|---|
| `awk -F: '{print $1}' /etc/passwd` | Another separator |
| `awk 'NR>1'` | Skip a CSV header |
| `awk '{print $NF}'` | Last column |
| `df -P \| awk '$5+0 > 80 {print $6, $5}'` | Disks above 80% |
| `awk '{print $1}' access.log \| sort \| uniq -c \| sort -rn \| head` | Top visitors |

> **At work:** "How bad was it between 08:53 and 08:54?" asks the manager.
> 
> **Do:** filter the time with awk, count errors, compute the average. Answer: "3 requests, 2 failed, both checkout".
> 
> **Not this:** "It looks like a lot of errors."

**Trap:** Time comparison like this works only because the format is fixed width (`08:53:00`). For CSV with commas inside quotes use a real CSV tool.

**Say:** "grep finds lines, sed changes lines, awk works with fields and calculates. If I need a column, a condition on a number or a total, I use awk."

**Real-life example:** a spreadsheet for the terminal: pick columns, filter rows, sum at the bottom.

## 7.5 sort, uniq, cut, tr, paste, xargs

```console
$ printf 'b 10\na 9\nb 10\n' > s.txt
$ sort -u s.txt
a 9
b 10
$ sort -k2 -n s.txt | head -n 1
a 9
$ sort s.txt | uniq -c | awk '{print $1, $2}'
1 a
2 b
$ echo "a,b,c" | cut -d, -f2
b
$ echo "Hello" | tr 'a-z' 'A-Z'
HELLO
```

| Command | When your team needs it |
|---|---|
| `sort -h` | Sort sizes such as `2K 10M 1G` (after `du -h`) |
| `uniq -c`, `uniq -d` | Count, show duplicates. **Input must be sorted** |
| `cut -d: -f1` | Simple one-character separator |
| `tr -d '\r'` | Remove Windows line endings |
| `paste -d, a b`, `join a b` | Put files side by side; join on a key |
| `split -l 100000 big.csv part_` | Large import in pieces |
| `find . -name '*.gz' -print0 \| xargs -0 rm` | Give a list of names as arguments |

**Trap:** `uniq` only removes **neighbouring** duplicates. And plain `sort` puts `10` before `9`; use `-n`.

> **At work:** Marketing asks how many **different** customers ordered yesterday, from a CSV export.
> 
> **Do:** `tail -n +2 orders.csv | cut -d, -f3 | sort -u | wc -l`.
> 
> **Not this:** open a 3 GB CSV in Excel, which stops at 1,048,576 rows.

**Say:** "`sort | uniq -c | sort -rn | head` is my standard top-N pipeline. `xargs` turns input lines into arguments, and I use `-print0` with `-0` so spaces in names are safe."

**Real-life example:** counting votes: sort the slips into piles, count each pile, put the biggest first.

## 7.6 jq: JSON

```console
$ echo '{"items":[{"name":"web-01","up":true},{"name":"web-02","up":false}]}' > s.json
$ jq -r '.items[] | select(.up == false) | .name' s.json
web-02
$ jq '.items | length' s.json
2
```

> **At work:** A script needs the image version from `kubectl get deploy shop -o json`.
> 
> **Do:** `jq -r '.spec.template.spec.containers[0].image'`.
> 
> **Not this:** `grep image | cut ...`. It breaks when the order or spacing changes.

**Say:** "For JSON I use `jq`, not grep, because it understands the structure. `-r` gives raw text without quotes for scripts."

**Real-life example:** asking for "the total on the invoice" instead of "whatever is on line 14".

## 7.7 Combine, cut and look inside: join, paste, split, tac, strings

```console
$ printf '1 Asha\n2 Ravi\n' > names.txt
$ printf '1 devops\n2 backend\n' > teams.txt
$ join names.txt teams.txt
1 Asha devops
2 Ravi backend
$ paste -d, names.txt teams.txt
1 Asha,1 devops
2 Ravi,2 backend
$ tac names.txt
2 Ravi
1 Asha
$ seq 1 25 > big.txt && split -l 10 -d big.txt part_
$ wc -l < part_02
5
$ cat part_* | cmp - big.txt && echo same
same
$ printf 'x\0\1API_KEY=abc\0' > tool.bin
$ grep API_KEY tool.bin
grep: tool.bin: binary file matches
$ strings tool.bin
API_KEY=abc
```

| Command | Remember |
|---|---|
| `join` | Like a database join. Both files **sorted** by the key |
| `paste` | Glues line 1 to line 1, without checking anything. `-s` puts all lines in one row |
| `split -b 100M big.tar.gz part_` | Pieces by size; join again with `cat part_* > big.tar.gz` |
| `tac` | Last line first |
| `strings` | Readable text inside a binary file (package `binutils`) |
| `cut -c1-2` | By character position, for fixed-width files |

> **At work:** A partner system accepts uploads up to 100 MB; your export has 900 MB.
> 
> **Do:** `split -b 90M export.gz part_`, send the pieces and a `sha256sum` of the original, so the partner can check the joined file.
> 
> **Not this:** ask for the limit to be removed on the day of the deadline.

> **At work:** Security asks whether an old program contains a password.
> 
> **Do:** `strings app | grep -iE 'password|secret|key='`. If you find one, **change the password**; every copy of the file contains it.
> 
> **Not this:** think that compiling hides a secret.

**Say:** "join matches lines by a sorted key, paste only by position. split and cat cut and rebuild large files, and I verify the result with a checksum. strings shows text in binaries, which is also why secrets do not belong in code."

**Real-life example:** paste: two class lists laid side by side. join: matching them by roll number, so a missing pupil does not shift everybody.

## 7.8 Test yourself

1. Lines without DEBUG? — `grep -v DEBUG`.
2. Replace in a file with a backup? — `sed -i.bak 's/a/b/g' file`.
3. Print the last column? — `awk '{print $NF}'`.
4. Why `sort` before `uniq`? — `uniq` compares neighbours only.
5. grep, sed or awk for an average? — awk.
6. Merge two files by a common key? — `sort` both, then `join`.

*Sources: TrainWithShubham 4:30-5:03 · freeCodeCamp ch. 13 · Kunal Kushwaha 0:37, 1:13-1:23, 1:45 · **PDF:** Regular Expressions, GREP*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Introduction to Linux](https://youtu.be/sWbUDq4S6Y8) by freeCodeCamp.org, [Linux For DevOps In One Shot (Hindi)](https://youtu.be/e01GGTKmtpc) by TrainWithShubham, and [Introduction to Linux & Terminal Commands](https://youtu.be/iwolPf6kN-k) by Kunal Kushwaha, with corrections and additions.

</div>
