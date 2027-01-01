---
title: "Computer Networks cheat sheet"
description: "Computer Networks cheat sheet: Layers, IP addressing, routing, TCP, DNS and network security."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:165}"}]
---

<nav class="doc-tabs" aria-label="Computer Networks documents" data-pagefind-ignore><a href="/computer-networks/handbook/">Handbook</a><a href="/computer-networks/interview/">Interview</a><a href="/computer-networks/visual/">Visual guide</a><a href="/computer-networks/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>TCP/IP, OSI and GATE topics</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Computer_Networks_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

Use this the day before an interview or exam. Numbers in brackets are chapters.

## Foundations

### Layers (3)

| No. | OSI layer | PDU | Address | Device | Protocols |
|---|---|---|---|---|---|
| 7 | Application | Data | | Proxy, WAF | HTTP, DNS, SMTP |
| 6 | Presentation | Data | | | Encoding, encryption |
| 5 | Session | Data | | | Dialog, checkpoints |
| 4 | Transport | Segment | Port, 16 bits | L4 balancer | TCP, UDP |
| 3 | Network | Packet | IP, 32 or 128 bits | Router | IP, ICMP |
| 2 | Data link | Frame | MAC, 48 bits | Switch, bridge | Ethernet, Wi-Fi |
| 1 | Physical | Bits | | Hub, repeater | Cables, radio |

IP stays the same end to end. MAC changes at every hop.

| TCP/IP layer | OSI layers |
|---|---|
| Application | 5, 6, 7 |
| Transport | 4 |
| Internet | 3 |
| Network access | 1, 2 |

### Network types and transmission (1)

| Type | Area | Example |
|---|---|---|
| PAN | A few metres | Phone and earbuds |
| LAN | Building | Office Ethernet, Wi-Fi |
| CAN | Campus | University |
| MAN | City | Bank branches |
| WAN | Country, world | Internet |

Simplex: one way. Half duplex: both ways in turn. Full duplex: both ways at once.

### Topologies and devices (2)

| Topology | Cables | Ports in total |
|---|---|---|
| Star | n | 2n |
| Ring | n | 2n |
| Full mesh | n(n-1)/2 | n(n-1) |

| Device | Collision domains | Broadcast domains |
|---|---|---|
| Hub | One | One |
| Switch | One per port | One (per VLAN) |
| Router | One per interface | One per interface |

### Signals, codes and cables (4)

| Item | Fact |
|---|---|
| NRZ-L, NRZ-I | Level gives the bit; 1 inverts the level |
| Manchester (IEEE) | 0 high to low, 1 low to high; baud = 2 × bit rate |
| Differential Manchester | Transition at the start = 0 |
| ASK, FSK, PSK, QAM | Amplitude, frequency, phase, amplitude + phase |
| UTP, STP | Twisted pairs, 100 m; STP adds a shield |
| Coaxial | One core with a surrounding shield |
| Fibre | Light, total internal reflection, no electrical noise |

### Switching (4)

| | Circuit | Virtual circuit | Datagram |
|---|---|---|---|
| Setup | Yes | Yes | No |
| Order | Kept | Kept | Not guaranteed |
| Example | Old phone | MPLS | Internet |

## Formulas

### Channel capacity (4)

| Quantity | Formula |
|---|---|
| Bit rate | baud × log2(L) |
| Nyquist, no noise | 2B log2(L) |
| Shannon, noise | B log2(1 + S/N) |
| Decibel | 10 log10(S/N); 30 dB = 1000 |

### Performance and flow control (5, 8)

| Quantity | Formula |
|---|---|
| Transmission time Tt | L / B |
| Propagation time Tp | d / v |
| a | Tp / Tt |
| Bandwidth-delay product | B × delay |
| N packets over k links | (k + N − 1) × L/B + k × Tp |
| Stop-and-Wait efficiency | 1 / (1 + 2a) |
| Sliding window efficiency | min(1, N / (1 + 2a)) |
| Go-Back-N window | 2^m − 1, receiver 1 |
| Selective Repeat window | 2^(m−1) on both sides |
| TCP throughput limit | window / RTT |

### Medium access (9)

| Protocol | Formula |
|---|---|
| Pure ALOHA | G e^(−2G), max 18.4% at G = 0.5 |
| Slotted ALOHA | G e^(−G), max 36.8% at G = 1 |
| CSMA/CD condition | Tt ≥ 2 Tp, L ≥ 2 Tp B |
| CSMA/CD efficiency | 1 / (1 + 6.44a) |
| Backoff after n collisions | K from 0 to 2^n − 1 |
| Token ring, early release | 1 / (1 + a/N) |

### Errors (7)

| Method | Fact |
|---|---|
| Parity | Finds odd numbers of errors |
| Checksum | 1's complement sum, complemented |
| CRC | Append (divisor length − 1) zeros, divide with XOR |
| Detect s errors | Distance s + 1 |
| Correct t errors | Distance 2t + 1 |
| Hamming parity bits | 2^r ≥ m + r + 1 |

## Data link facts (6, 10)

| Item | Value |
|---|---|
| Ethernet frame | 64 to 1518 bytes |
| Ethernet payload (MTU) | 46 to 1500 bytes |
| Preamble + SFD | 7 + 1 bytes |
| HDLC flag | 01111110, stuff 0 after five 1s |
| VLAN tag | 4 bytes, 12-bit ID |
| STP root | Lowest bridge ID |
| Piconet | 1 primary + 7 active |
| Wi-Fi access | CSMA/CA, RTS/CTS |

## IP addressing (11, 12)

### Subnet table

| Prefix | Mask end | Block | Hosts |
|---|---|---|---|
| /24 | 0 | 256 | 254 |
| /25 | 128 | 128 | 126 |
| /26 | 192 | 64 | 62 |
| /27 | 224 | 32 | 30 |
| /28 | 240 | 16 | 14 |
| /29 | 248 | 8 | 6 |
| /30 | 252 | 4 | 2 |

Block = 256 − mask octet. Network = round down to a multiple. Broadcast = next network − 1.

| Idea | Meaning |
|---|---|
| CIDR | Any prefix length, a.b.c.d/n; no classes |
| FLSM, VLSM | Equal subnets; subnets of different size, largest first |
| Supernetting | Join contiguous blocks: four /24 become one /22 |
| Longest prefix match | The most specific route wins |

### Classes and special ranges

| Class | First octet | Mask |
|---|---|---|
| A | 1 - 126 | /8 |
| B | 128 - 191 | /16 |
| C | 192 - 223 | /24 |
| D | 224 - 239 | Multicast |
| E | 240 - 255 | Reserved |

| Range | Use |
|---|---|
| 10/8, 172.16/12, 192.168/16 | Private |
| 127/8, `::1` | Loopback |
| 169.254/16 | DHCP failed |
| 0.0.0.0/0 | Default route |

## Network layer (13, 14)

| Item | Fact |
|---|---|
| IPv4 header | 20 to 60 bytes, IHL × 4 |
| Fragment offset | Bytes ÷ 8 |
| MF = 0 | Last fragment |
| Protocol numbers | 1 ICMP, 6 TCP, 17 UDP |
| ARP | IP to MAC; broadcast request, unicast reply |
| DHCP | Discover, Offer, Request, Ack; UDP 67, 68 |
| NAT (PAT) | Many private to one public, by port |
| IPv6 | 128 bits, fixed 40-byte header, no checksum |

| | RIP | OSPF | BGP |
|---|---|---|---|
| Type | Distance vector | Link state | Path vector |
| Algorithm | Bellman-Ford | Dijkstra | Policy |
| Metric | Hops, max 15 | Bandwidth cost | AS path |
| Transport | UDP 520 | IP 89 | TCP 179 |

## Transport (15)

| | TCP | UDP |
|---|---|---|
| Header | 20 to 60 bytes | 8 bytes |
| Connection | Yes | No |
| Reliable, ordered | Yes | No |
| Use | Web, files, mail | DNS, calls, games, QUIC |

| Event | cwnd in Reno |
|---|---|
| Below ssthresh | Doubles per RTT |
| Above ssthresh | +1 MSS per RTT |
| Timeout | 1 MSS |
| 3 duplicate ACKs | Half |

Open: SYN, SYN-ACK, ACK. Close: FIN, ACK, FIN, ACK. Sender limit: min(rwnd, cwnd).

| Timer and shaping | Formula |
|---|---|
| SRTT | ⅞ SRTT + ⅛ sample |
| RTO (Jacobson) | SRTT + 4 × RTTVAR |
| Karn | No sample from resent segments; double the RTO |
| Leaky bucket | Constant output |
| Token bucket burst | C / (M − r) |

## Application and security (16, 17)

| Port | Service | Port | Service |
|---|---|---|---|
| 20, 21 | FTP | 80 | HTTP |
| 22 | SSH | 110 | POP3 |
| 23 | Telnet | 143 | IMAP |
| 25, 587 | SMTP | 443 | HTTPS |
| 53 | DNS | 3306 | MySQL |
| 67, 68 | DHCP | 5432 | PostgreSQL |

| Code | Meaning | Code | Meaning |
|---|---|---|---|
| 200 | OK | 403 | Forbidden |
| 201 | Created | 404 | Not found |
| 301 | Moved permanently | 429 | Too many requests |
| 304 | Not modified | 500 | Server error |
| 400 | Bad request | 502 | Bad gateway |
| 401 | Not authenticated | 504 | Gateway timeout |

| DNS record | Maps | HTTP version | Main idea |
|---|---|---|---|
| A, AAAA | Name to IPv4, IPv6 | 1.0 | One request per connection |
| CNAME | Name to name | 1.1 | Keep-alive, Host header |
| MX | Domain to mail server | 2 | Many streams, one TCP connection |
| NS, TXT | Name server, free text | 3 | QUIC over UDP |

| Item | Fact |
|---|---|
| Cookie flags | HttpOnly, Secure, SameSite |
| Session | Data on the server, ID in the cookie |
| Email | SMTP pushes; POP3 downloads; IMAP synchronizes |
| Socket server | socket, bind, listen, accept, recv, send, close |
| URL answer | DNS, TCP, TLS, HTTP, server, render |
| TLS 1.3 | Hello + key share, certificate, session keys; 1 RTT |
| VPN | Encrypted tunnel; IPsec tunnel mode or WireGuard |
| Firewalls | Packet filter, stateful, application (WAF) |
| IDS, IPS | Warns only; also blocks |

| Crypto | Fact |
|---|---|
| Secrecy | Receiver's public key |
| Signature | Sender's private key |
| Symmetric keys for n users | n(n − 1)/2 |
| RSA | e × d mod φ(n) = 1 |
| Diffie-Hellman | Shared secret g^(ab) mod p; needs signatures |
| Caesar | (P + k) mod 26 |
| IPsec | AH integrity, ESP encryption |

### Attacks and commands (17)

| Attack | Defence | Command | Checks |
|---|---|---|---|
| Sniffing | TLS | `ip addr` | Own address |
| Man in the middle | Certificates, HSTS | `ping` | Reachability, RTT |
| ARP spoofing | Dynamic ARP inspection | `traceroute` | Path |
| DNS spoofing | DNSSEC, TLS | `dig` | DNS |
| SYN flood | SYN cookies | `ss -tulpn` | Listening ports |
| DDoS | CDN, rate limits | `nc -vz` | Port open? |
| Replay | Nonce, timestamp | `curl -v` | TLS and HTTP |

### One line each

These are not in the chapters; know the name.

| Term | Meaning |
|---|---|
| IGMP | Hosts join IPv4 multicast groups |
| SCTP | Transport with several streams and paths |
| EIGRP | Cisco's advanced distance vector protocol |
| MIME | Lets email carry attachments and other alphabets |
| Kerberos | Login with tickets from a trusted server |
| SDN | A central controller programs the switches |
| LACP | Joins several links into one logical link |
| gRPC | Remote calls over HTTP/2 with Protocol Buffers |
| OAuth 2.0 | Lets an app access your data without your password |
| JWT | Signed token with claims; signed, not encrypted |

> **Exam traps:** kbps uses 1000; KB in memory questions uses 1024.
> 
> 
> 
> • Turn dB into a ratio before using Shannon.
> 
> 
> 
> • Check whether a delay is one way or round trip.
> 
> 
> 
> • Usable hosts are 2^h − 2, addresses are 2^h.
> 
> 
> 
> • The fragment offset is divided by 8, the header length by 4.
> 
> 
> 
> • In Go-Back-N the lost packet is counted by transmission, not by packet number.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Computer Networks](https://www.youtube.com/playlist?list=PLBlnK6fEyqRgMCUAG0XRw78UA8qnv6jEx) by Neso Academy, [Computer Networking course](https://youtu.be/IPvYjXCsTg8) by Kunal Kushwaha, and [Computer Networks](https://www.youtube.com/playlist?list=PLxCzCOWd7aiGFBD2-2joCpWOLUrDLvVV_) by Gate Smashers, with corrections and additions.

</div>
