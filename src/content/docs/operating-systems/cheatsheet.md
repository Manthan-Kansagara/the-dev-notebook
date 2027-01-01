---
title: "Operating Systems cheat sheet"
description: "Operating Systems cheat sheet: Processes, threads, scheduling, deadlocks, memory and files."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:165}"}]
---

<nav class="doc-tabs" aria-label="Operating Systems documents" data-pagefind-ignore><a href="/operating-systems/handbook/">Handbook</a><a href="/operating-systems/interview/">Interview</a><a href="/operating-systems/visual/">Visual guide</a><a href="/operating-systems/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Concepts, Linux and GATE topics</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Operating_Systems_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

Use this the day before an interview or exam. Numbers in brackets are chapters, for when you need the full explanation.

## Foundations and processes

### OS basics (1, 2)

| Term | One line |
|---|---|
| Operating system | Manages hardware and gives programs a safe place to run |
| Kernel | Privileged core that stays in memory |
| Shell | User program that reads commands |
| Multiprogramming | Switch when a job waits for I/O |
| Multitasking | Also switch when the time slice ends |
| Multiprocessing | Two or more CPUs or cores |
| Interrupt | Hardware signal: save state, run handler, resume |
| Trap | Software interrupt, used by system calls |
| DMA | Device to memory copy, one interrupt per block |
| System call | Controlled entry from user mode to kernel mode |
| Monolithic, microkernel | All services in the kernel, only the essentials |
| Boot order | Firmware, POST, bootloader, kernel, first process |
| Real-time OS | Must meet deadlines; hard or soft |
| Distributed OS | Many machines act as one system |
| Policy, mechanism | What to do, how to do it |
| VM, container | Own kernel, or the host's kernel |
| Linker, loader | Builds the executable, puts it in RAM |

### Processes and threads (3, 5)

| Term | One line |
|---|---|
| Process | Program in execution, with its own memory |
| Thread | Unit of execution inside a process |
| PCB | Saved state: PID, registers, memory, files |
| Context switch | Save one PCB, load another; pure overhead |
| Long-term scheduler | Decides who enters memory |
| Short-term scheduler | Decides who gets the CPU |
| Medium-term scheduler | Swaps processes out and in |
| `fork()` | 0 in child, child PID in parent, -1 on error |
| `exec()` | New program, same PID |
| n forks in a row | 2^n processes, 2^n - 1 children |
| Zombie | Finished, but parent has not called `wait` |
| Orphan | Parent finished first; adopted by init |

| | Process | Thread |
|---|---|---|
| Memory | Separate | Shared: code, data, heap, files |
| Private | Everything | Stack, registers, program counter |
| Switch | Slower | Faster |
| Crash | Isolated | Can end the whole process |

| Thread model | Meaning |
|---|---|
| Many-to-one | One blocking call blocks all; no parallelism |
| One-to-one | Linux and Windows |
| Many-to-many | Many user threads on fewer or equal kernel threads |

### IPC (4)

| Mechanism | Use it for |
|---|---|
| Shared memory | Large data on one machine; you synchronize |
| Pipe | One-way stream between related processes |
| Message queue | Separate small messages |
| Signal | A tiny notification |
| Socket | Two-way, also across machines |
| RPC | Calling a function on another machine |

| IPC term | One line |
|---|---|
| Socket | IP address + port |
| Stub | Local stand-in that packs (marshals) the arguments |
| Matchmaker | Tells the client the port of an RPC |
| Rendezvous | Both send and receive block |

## CPU scheduling (6, 7)

### Formulas

| Quantity | Formula |
|---|---|
| Turnaround time | CT − AT |
| Waiting time | TAT − BT (also subtract I/O time) |
| Response time | First CPU time − AT |
| Throughput | Processes finished / total time |
| Predicted burst | α × last actual + (1 − α) × last prediction |
| Longest wait for a turn in RR | (n − 1) × quantum |

### Algorithms

| Algorithm | Picks | Preemptive | Main weakness |
|---|---|---|---|
| FCFS | Earliest arrival | No | Convoy effect |
| SJF | Smallest burst | No | Burst unknown, starvation |
| SRTF | Smallest remaining | Yes | Starvation, more switches |
| Priority | Highest priority | Both | Starvation; fix with aging |
| Round robin | Next in queue | Yes | Depends on the quantum |
| MLQ | By fixed class | Usually | Rigid |
| MLFQ | By behaviour | Yes | Many settings to tune |

> **Exam traps:** Check whether a small number means high or low priority.
> 
> 
> 
> • In round robin, a new arrival joins the queue before the preempted process.
> 
> 
> 
> • Show CPU idle gaps in the Gantt chart.

## Synchronization and deadlocks

### Critical section (8)

| Requirement | Meaning |
|---|---|
| Mutual exclusion | Only one inside |
| Progress | An empty section is given to someone who wants it |
| Bounded waiting | Nobody waits for unlimited turns |

| Method | Mutual exclusion | Progress | Bounded waiting |
|---|---|---|---|
| Lock variable | No | Yes | No |
| Strict alternation | Yes | No | Yes |
| Test and set (simple) | Yes | Yes | No |
| Peterson (2 processes) | Yes | Yes | Yes |

### Tools (9)

| Tool | Remember |
|---|---|
| Mutex | One owner; the owner unlocks |
| Binary semaphore | 0 or 1; no owner |
| Counting semaphore | N identical resources |
| Final semaphore value | initial − waits + signals |
| Condition variable | Wait in a `while` loop, with a mutex |
| Monitor | One active thread inside, enforced by the language |
| Spinlock | Loops while waiting; only for very short waits |

### Classic problems (10)

| Problem | Semaphores | Danger |
|---|---|---|
| Producer-consumer | `mutex=1, empty=N, full=0` | `wait(mutex)` before `wait(empty)` deadlocks |
| Readers-writers | `mutex=1, wrt=1`, reader count | Writers may starve |
| Dining philosophers | One per chopstick | All take the left one: deadlock |

### Deadlock (11)

| Item | Remember |
|---|---|
| Four conditions | Mutual exclusion, hold and wait, no preemption, circular wait |
| Prevent | Break one condition; lock ordering is the practical way |
| Avoid | Banker's algorithm keeps the state safe |
| Detect | Wait-for graph, then abort or roll back |
| Ignore | Ostrich method; most general systems |
| Need | Max − Allocation |
| Cycle in the graph | Certain deadlock only with single instances |
| Enough units | n × (k − 1) + 1 for n processes needing k each |

## Memory

### Allocation (12)

| Term | One line |
|---|---|
| Logical, physical address | From the CPU, real place in RAM |
| MMU | Hardware that translates |
| Internal fragmentation | Waste inside an allocated block |
| External fragmentation | Free space in scattered pieces |
| Compaction | Move processes to join the holes |
| First, best, worst fit | First hole, smallest that fits, largest |
| CPU utilisation | 1 − p^n (p = fraction of time in I/O) |

### Paging and segmentation (13)

| Quantity | Formula |
|---|---|
| Offset bits | log2(page size) |
| Number of pages | Logical space / page size |
| Number of frames | Physical memory / page size |
| Page table size | Pages × entry size |
| Physical address | Frame × page size + offset |
| Access time with TLB | h(t + m) + (1 − h)(t + 2m) |

| | Paging | Segmentation |
|---|---|---|
| Piece size | Fixed | Variable |
| Based on | Hardware convenience | Program meaning |
| Fragmentation | Internal | External |
| Table holds | Frame number | Base and limit |

### Virtual memory (14)

| Term | One line |
|---|---|
| Demand paging | Load a page when it is first used |
| Page fault | Page is not in RAM: trap, load, restart |
| Access time with faults | (1 − p) × memory + p × fault service |
| Dirty bit | Changed page; write back before removal |
| FIFO | Remove the oldest; shows Belady's anomaly |
| Optimal | Remove the one used farthest ahead; benchmark only |
| LRU | Remove the one unused for longest |
| Thrashing | More paging than useful work |
| Cure for thrashing | Fewer processes, working set, more RAM |

## Storage, files and security

### Disk (15)

| Quantity | Formula |
|---|---|
| Capacity | Surfaces × tracks × sectors × bytes |
| Access time | Seek + rotational latency + transfer |
| Average rotational latency | Half a rotation; one rotation = 60 / RPM seconds |

| Algorithm | Movement |
|---|---|
| FCFS | Arrival order |
| SSTF | Nearest first; far requests may starve |
| SCAN | To the end of the disk, then back |
| LOOK | To the last request, then back |
| C-SCAN | One direction only, end to end |
| C-LOOK | One direction only, between requests |

### Files (16)

| Allocation | Direct access | External fragmentation | Weak point |
|---|---|---|---|
| Contiguous | Yes | Yes | Hard to grow |
| Linked | No | No | One broken pointer |
| Indexed | Yes | No | Space for the index |

**Inode:** metadata and block pointers, but not the file name. Reach = direct + single + double + triple indirect blocks. Pointers per block = block size / pointer size.

| Term | One line |
|---|---|
| Journaling | Log the change first, replay it after a crash |
| `fsync` | Forces written data to the disk |
| RAID 0, 1, 5 | Striping, mirroring, striping with parity |

### Security and Linux (17)

| Item | Remember |
|---|---|
| Authentication, authorization | Who are you, what may you do |
| Virus, worm | Needs a host file, spreads by itself |
| Trojan, spyware | Looks genuine; secretly collects data |
| ACL, capability list | Rights stored per object; per user |
| `chmod 750` | Owner rwx, group r-x, others nothing |
| `ps`, `top` | Processes |
| `free -h`, `df -h` | Memory, disk space |
| `ss -ltnp` | Which process listens on which port |
| `kill`, `kill -9` | Ask to stop (SIGTERM), force (SIGKILL) |

## Pairs that get confused

| Pair | The difference |
|---|---|
| Deadlock, starvation | Nobody moves; one waits while others move |
| Concurrency, parallelism | In progress together; running at the same instant |
| Mode switch, context switch | Privilege changes; process changes |
| Preemption, blocking | CPU taken away; process gives it up |
| Page, frame | Piece of the program; slot in RAM |
| Swapping, paging | Whole process; single pages |
| Progress, bounded waiting | Free section is given; the wait is limited |
| Spatial, temporal locality | Neighbours next; the same item again |
| Hard link, symbolic link | Same inode; a path to the name |
| Prevention, avoidance | Fixed rule; check every request |

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Operating System](https://www.youtube.com/playlist?list=PLBlnK6fEyqRiVhbXDGLXDk_OQAeuVcp2O) by Neso Academy, [Operating System](https://www.youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p) by Gate Smashers, and [Operating System](https://www.youtube.com/playlist?list=PLDzeHZWIZsTr3nwuTegHLa2qlI81QweYG) by CodeHelp, with corrections and additions.

</div>
