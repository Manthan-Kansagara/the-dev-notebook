---
title: "Challenges: Web Scraping and Web APIs"
description: "Challenges: Web Scraping and Web APIs: a chapter of the Python handbook."
head: [{"tag":"title","content":"Challenges: Web Scraping and Web APIs | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"17. Challenges: Web Scraping and Web APIs","order":18}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `challenges/03_web_scraping/` (10 programs plus saved results), and the course board

**Outputs checked with:** Python 3.13 and Beautiful Soup 4.14 on Windows, using sample HTML

**Research date:** 2026-12-24

## 17.1 How scraping works

```text
request page  ->  get HTML  ->  parse it  ->  select elements  ->  clean the text  ->  save
```

**Concept.** A web page is HTML: nested **tags** with attributes. **`requests`** downloads it and **Beautiful Soup** turns the text into a tree you can search.

```bash
uv add requests beautifulsoup4      # or: pip install requests beautifulsoup4
```

### The calls you will use

| Call | Result |
|---|---|
| `soup.find("small", class_="author")` | first match or `None` |
| `soup.find_all("h2")` | list of all matches |
| `soup.select("li.next > a")` | list, using a CSS selector |
| `soup.select_one("p.price_color")` | first match or `None` |
| `tag.get_text(strip=True)` | the text inside |
| `tag["href"]`, `tag.get("href")` | an attribute |

### Important points before you scrape

- Read the site's terms and its `robots.txt`, and use an official API when there is one.
- Set a `timeout`, send few requests, pause between them, and identify your program with a `User-Agent`.
- Do not collect personal data without a lawful reason.
- A change in the page layout breaks a scraper, so check that you found something.

The programs in this chapter contact real websites, so they are shown without running them. The parsing is demonstrated on small sample HTML, and the files already in your folder show earlier results.

```python
from bs4 import BeautifulSoup

html = """<article class="product_pod">
  <h3><a href="book_1.html" title="A Light in the Attic">A Light in ...</a></h3>
  <p class="price_color">£51.77</p></article>"""
soup = BeautifulSoup(html, "html.parser")
link = soup.select_one("h3 > a")
print(link["title"])
print(link.get_text(), link["href"])
print(soup.find("p", class_="price_color").text)
print(soup.select_one("li.next > a"))
```

```text
A Light in the Attic
A Light in ... book_1.html
£51.77
None
```

## 17.2 Wikipedia headings (`day_01.py`)

**Course code:** [`challenges/03_web_scraping/day_01.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/03_web_scraping/day_01.py)

**Explanation.** The page is downloaded with a timeout, `raise_for_status()` turns 4xx and 5xx answers into exceptions, and `find_all("h2")` collects the headings.

### ⚠️ The function does not finish the task

- It never returns `headers`, although the error branch returns `[]`; on success the result is `None`.
- It does not print the count or only the first 10.
- It does not remove `[edit]`.
- Wikipedia asks automated clients to send a descriptive `User-Agent`; requests without one may be refused.

### Corrected parsing

```python
from bs4 import BeautifulSoup

def h2_titles(html):
    soup = BeautifulSoup(html, "html.parser")
    titles = (tag.get_text(strip=True).removesuffix("[edit]") for tag in soup.find_all("h2"))
    return [t for t in titles if t and t.lower() != "contents"]

html = "<h2>Contents</h2><h2>History<span>[edit]</span></h2><h2>Design<span>[edit]</span></h2>"
titles = h2_titles(html)
print(len(titles), titles[:10])
```

```text
2 ['History', 'Design']
```

## 17.3 Hacker News top 20 (`day_02.py`)

**Course code:** [`challenges/03_web_scraping/day_02.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/03_web_scraping/day_02.py)

**Explanation.** The CSS selector `span.titleline > a` means "an `a` directly inside a `span` with class `titleline`". The slice `[:20]` keeps twenty, and `DictWriter.writerows` saves them. `hn_top20.csv` holds an earlier result.

**Issue.** Posts on the site itself use relative links such as `item?id=1`, which are useless in a CSV file. `urljoin` makes them absolute:

```python
from urllib.parse import urljoin

base = "https://news.ycombinator.com/"
print(urljoin(base, "item?id=1"))
print(urljoin(base, "https://example.com/post"))
```

```text
https://news.ycombinator.com/item?id=1
https://example.com/post
```

**Note.** Hacker News also has an official JSON API, which is better than reading its HTML.

## 17.4 70 books with pagination (`day_03.py`)

**Course code:** [`challenges/03_web_scraping/day_03.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/03_web_scraping/day_03.py)

**Explanation.** `scrape_page` returns the books **and** the next page's address. The loop follows the "next" link until it has 70 books or there is no next page, then cuts the list to exactly 70. This is the standard pagination pattern.

**⚠️ Your `books_data.json` has broken prices**, saved as `Â£51.77` instead of `£51.77`. The site does not name its character set, so `requests` guesses Latin-1 while the page is really UTF-8:

```python
raw = "£51.77".encode("utf-8")
print(raw.decode("latin-1"))
print(raw.decode("utf-8"))
```

```text
Â£51.77
£51.77
```

**Fix:** pass bytes to the parser, `BeautifulSoup(response.content, "html.parser")`, or set `response.encoding = "utf-8"` before using `response.text`.

### Store prices as numbers

```python
from decimal import Decimal

print(Decimal("£51.77".lstrip("£")) * 2)
```

```text
103.54
```

## 17.5 Downloading cover images (`day_04.py`)

**Course code:** [`challenges/03_web_scraping/day_04.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/03_web_scraping/day_04.py)

**Explanation.** `stream=True` with `iter_content` writes the image in chunks instead of holding it all in memory, in binary mode `"wb"`. `sanitize_filename` removes characters that are not allowed in file names. The ten files in `images/` are the earlier result.

```python
import re

def sanitize_filename(title):
    return re.sub(r'[^\w\-_. ]', '', title).replace(" ", "_")

print(sanitize_filename("A Light in the Attic"))
print(sanitize_filename('Sharp Objects: "a/b"?'))
print(len(sanitize_filename("x" * 300)))
```

```text
A_Light_in_the_Attic
Sharp_Objects_ab
300
```

### Issues

- The first request has no timeout or status check.
- A very long title exceeds the file-name limit; cut it, for example `[:100]`.
- "All 10 books covers downloaded" is printed even if some failed.

## 17.6 The same with `wget` (`day_05.py`)

**Course code:** [`challenges/03_web_scraping/day_05.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/03_web_scraping/day_05.py)

**Explanation.** It repeats day 4 but calls `wget.download`, which also draws a progress bar.

### Issues

- ⚠️ The `wget` package on PyPI (3.2) has not been updated since 2015, and it is not the GNU `wget` program. Prefer `requests` or `httpx`.
- `download_image` is now unused.
- `wget.download` does not overwrite; it adds a number to the new name.

## 17.7 Quote images (`day_06.py`)

**Course code:** [`challenges/03_web_scraping/day_06.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/03_web_scraping/day_06.py)

**Explanation.** Each quote's text and author are scraped, then **Pillow** creates an 800 × 400 image, draws the wrapped quote and the author, and saves a PNG. The course board sketches this layout: an image with `x` and `y` axes, a "Quote" box near the top left and an "Author" box lower right.

```text
(0,0) ------------------> x
  |   (40,60)  quote text, wrapped at 60 characters
  |                                (500, y_text)  - author
  v y
```

The vertical position of the author is computed as 60 + (number of line breaks × 15) + 40:

```python
import textwrap

quote = "The world as we have created it is a process of our thinking. " * 2
wrapped = textwrap.fill(quote.strip(), width=60)
print(wrapped.count("\n") + 1, 60 + wrapped.count("\n") * 15 + 40)
```

```text
3 130
```

### Issues

- `load_default()` gives a small font. Load a font file with `ImageFont.truetype(path, 28)` for a readable image.
- The fixed 15 pixels per line breaks with a larger font; measure with `draw.multiline_textbbox`.
- No timeout or status check on the request.

## 17.8 Crypto prices with a graph (`day_07.py`)

**Course code:** [`challenges/03_web_scraping/day_07.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/03_web_scraping/day_07.py)

**Explanation.** This uses a **JSON API** instead of HTML, so there is nothing to parse. `params` builds the query string, rows are appended with one timestamp, and `plot_graph` filters the CSV for one coin and plots price against time. `crypto_prices.csv` holds earlier results.

**⚠️ No error handling.** The free API limits how often you may call it. An error answer is a dictionary, not a list; looping over it gives strings, and `coin["id"]` then raises `TypeError`:

```python
answer = {"status": {"error_code": 429, "error_message": "rate limit"}}
try:
    for coin in answer:
        coin["id"]
except TypeError as error:
    print(type(error).__name__, repr(coin))
```

```text
TypeError 'status'
```

**Fix:** add `timeout=10` and `response.raise_for_status()`. Also open the CSV with `encoding="utf-8"`, and use `datetime.now(timezone.utc).isoformat()` for an unambiguous time.

## 17.9 Fetching every hour (`day_08.py`)

**Course code:** [`challenges/03_web_scraping/day_08.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/03_web_scraping/day_08.py)

**Explanation.** `schedule.every().hour.at(":00").do(job)` registers the job. The endless loop wakes once a minute and runs what is due.

### Issues

- Nothing happens until the next full hour. Call `job()` once before the loop to start at once.
- ⚠️ One network error raises out of `run_pending()` and stops the whole program.
- The program must stay running. For real jobs use the operating system's scheduler (Task Scheduler, cron) or APScheduler.

```python
def job():
    raise ConnectionError("API unreachable")

def safe(task):
    try:
        task()
    except Exception as error:
        print(f"job failed: {error}")

safe(job)
print("scheduler still running")
```

```text
job failed: API unreachable
scheduler still running
```

## 17.10 Storing prices in SQLite (`day_09.py`)

**Course code:** [`challenges/03_web_scraping/day_09.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/03_web_scraping/day_09.py)

**Explanation.** `CREATE TABLE IF NOT EXISTS` prepares the table, inserts use `?` placeholders (which prevents SQL injection), and the search orders by timestamp descending with `LIMIT 1` to get the latest price. `crypto.db` is the result.

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE crypto_prices (timestamp TEXT, coin TEXT, price REAL)")
rows = [("2025-06-20 01-00-00", "bitcoin", 104297.0), ("2025-06-20 02-00-00", "bitcoin", 104500.0)]
conn.executemany("INSERT INTO crypto_prices VALUES (?, ?, ?)", rows)
query = "SELECT price FROM crypto_prices WHERE coin = ? ORDER BY timestamp DESC LIMIT 1"
print(conn.execute(query, ("bitcoin",)).fetchone())
print(conn.execute(query, ("x' OR '1'='1",)).fetchone())
conn.close()
```

```text
(104500.0,)
None
```

### Issues

- A coin that is not found prints nothing; say "not found".
- `schedule` and `time` are imported but unused.
- `save_to_database` can use `executemany`.

## 17.11 Reading a PDF (`day_10.py`)

**Course code:** [`challenges/03_web_scraping/day_10.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/03_web_scraping/day_10.py)

**Explanation.** `fitz` is the import name of **PyMuPDF** (`pip install pymupdf`; new code can write `import pymupdf`). It opens the document, takes the text of every page and joins it. It is not installed here, so this was not run.

### Improvements

- Use `with fitz.open(path) as doc:` so the file closes even after an error.
- Collect pages in a list and join once.
- A scanned page has no text layer; it needs OCR.
- PyMuPDF is licensed under AGPL or a commercial licence. Check that before using it in a closed product; `pypdf` has a permissive licence.

## 17.12 Reliable fetching

Every program above needs the same three protections: a timeout, a status check and a limited retry with growing delays.

```python
import time

def fetch_with_retry(fetch, attempts=3, delay=0.01):
    for attempt in range(1, attempts + 1):
        try:
            return fetch()
        except ConnectionError as error:
            if attempt == attempts:
                raise
            print(f"attempt {attempt} failed: {error}")
            time.sleep(delay * 2 ** (attempt - 1))

answers = iter([ConnectionError("reset"), ConnectionError("reset"), "<html>ok</html>"])

def fake():
    value = next(answers)
    if isinstance(value, Exception):
        raise value
    return value

print(fetch_with_retry(fake))
```

```text
attempt 1 failed: reset
attempt 2 failed: reset
<html>ok</html>
```

## 17.13 Modern tools and alternatives

| Need | Established | Also common |
|---|---|---|
| HTTP | `requests` 2.34 | `httpx` 0.29 (sync and async) |
| Parsing | Beautiful Soup 4.15 | `lxml` 6.2, `selectolax` 1.0 (faster) |
| Crawling many pages | Scrapy 2.20 | |
| Pages built by JavaScript | Selenium | Playwright 1.66 |
| Retrying | | `tenacity` |
| Scheduling | cron, Task Scheduler | APScheduler 3.11; `schedule` 1.2 for small scripts |
| PDF text | `pypdf` 7.4 | PyMuPDF |

Start with `requests` and Beautiful Soup. Use a browser tool only when the data is not in the HTML or in an API the page calls. Versions are the latest on the research date.

## 17.14 Real-world industry implementation

### A. Basic: one session for many requests

A `Session` reuses the connection and shares headers (not run: needs the network).

```python
import requests

with requests.Session() as session:
    session.headers["User-Agent"] = "study-bot/1.0"
    response = session.get("https://books.toscrape.com/", timeout=10)
    response.raise_for_status()
```

### B. Practical: respect `robots.txt`

```python
from urllib.robotparser import RobotFileParser

rules = RobotFileParser()
rules.parse(["User-agent: *", "Disallow: /private/", "Crawl-delay: 5"])
print(rules.can_fetch("study-bot", "https://example.com/books"))
print(rules.can_fetch("study-bot", "https://example.com/private/a"))
print(rules.crawl_delay("study-bot"))
```

```text
True
False
5
```

### C. Production style: separate fetching from parsing

```python
# file: scraper/src/scraper/__init__.py
```

```python
# file: scraper/src/scraper/books.py
from dataclasses import dataclass
from decimal import Decimal
from urllib.parse import urljoin

from bs4 import BeautifulSoup

@dataclass(frozen=True)
class Book:
    title: str
    price: Decimal

def parse_page(html, url):
    """Return (books, next page URL or None). Pure function: no network."""
    soup = BeautifulSoup(html, "html.parser")
    books = [
        Book(a["title"], Decimal(p.get_text(strip=True).lstrip("£")))
        for item in soup.select("article.product_pod")
        if (a := item.select_one("h3 > a")) and (p := item.select_one("p.price_color"))
    ]
    link = soup.select_one("li.next > a")
    return books, urljoin(url, link["href"]) if link else None

def crawl(fetch, url, limit):
    books = []
    while url and len(books) < limit:
        found, url = parse_page(fetch(url), url)
        if not found:
            raise RuntimeError("no books found: has the page layout changed?")
        books += found
    return books[:limit]
```

```python
# file: scraper/tests/test_books.py
from decimal import Decimal

import pytest

from scraper.books import crawl

ITEM = '<article class="product_pod"><h3><a title="{}">x</a></h3><p class="price_color">£{}</p></article>'
PAGES = {
    "http://x/page-1.html": ITEM.format("A", "1.50") + '<li class="next"><a href="page-2.html">n</a></li>',
    "http://x/page-2.html": ITEM.format("B", "2.00"),
}

def test_follows_next_link():
    books = crawl(PAGES.get, "http://x/page-1.html", limit=10)
    assert [(b.title, b.price) for b in books] == [("A", Decimal("1.50")), ("B", Decimal("2.00"))]

def test_layout_change_is_reported():
    with pytest.raises(RuntimeError):
        crawl(lambda url: "<html></html>", "http://x/", limit=1)
```

**Behind an API** (illustrative, not run). The scrape runs as a background job and the API serves stored results:

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/books")
def list_books(limit: int = 20):
    return load_books_from_database(limit)  # filled by the scheduled crawler
```

### D. Why it is written this way

| Choice | Reason |
|---|---|
| `fetch` passed in | Tests need no network; retries can be added in one place |
| Pure `parse_page` | The fragile part is easy to test with saved HTML |
| Error when nothing is found | A layout change does not silently give empty data |
| `Decimal` prices | Numbers you can calculate with |

**In GenAI/RAG work** scraping feeds the knowledge base: fetch, extract the main text, keep the source URL and date, split into chunks, embed. Scraped text is untrusted input; instructions inside it must never be followed by your model or agent.

**Real project to study:** [scrapy/scrapy](https://github.com/scrapy/scrapy).

## 17.15 Practice questions with solutions

**Practice question 17.1:** Extract all link addresses from a piece of HTML.

### Solution

```python
from bs4 import BeautifulSoup

soup = BeautifulSoup('<a href="/a">A</a> <a>no href</a> <a href="/b">B</a>', "html.parser")
print([a["href"] for a in soup.select("a[href]")])
```

```text
['/a', '/b']
```

**Practice question 17.2:** Pair each quote with its author.

### Solution

```python
from bs4 import BeautifulSoup

html = '<div class="quote"><span class="text">“Be yourself.”</span><small class="author">Oscar</small></div>'
for q in BeautifulSoup(html, "html.parser").select("div.quote"):
    print(q.select_one(".text").text.strip("“”"), "-", q.select_one(".author").text)
```

```text
Be yourself. - Oscar
```

**Practice question 17.3:** Build the query string for page 2 of a search for "chai tea".

### Solution

```python
from urllib.parse import urlencode

print(urlencode({"q": "chai tea", "page": 2}))
```

```text
q=chai+tea&page=2
```

## 17.16 Interview preparation and FAQs

### Beginner

**Interview question 17.1:** What is the difference between `find` and `find_all`?

### Answer

`find` returns the first match or `None`; `find_all` returns a list.

**Follow-up question:** Why check for `None`?

**Follow-up answer:** Calling a method on it raises `AttributeError`.

**Interview question 17.2:** What does `raise_for_status()` do?

### Answer

It raises `HTTPError` for 4xx and 5xx responses.

### Intermediate

**Interview question 17.3:** What is the difference between `response.text` and `response.content`?

### Answer

`text` is a string decoded with the guessed or declared encoding; `content` is the raw bytes.

**Follow-up question:** When do you prefer bytes?

**Follow-up answer:** For binary files, and when the server does not declare the encoding.

**Interview question 17.4:** How do you scrape several pages?

### Answer

Follow the "next" link or a page number, with a stop condition and a pause between requests.

### Advanced

**Interview question 17.5:** The data is missing from the downloaded HTML. Why, and what do you do?

### Answer

JavaScript adds it later. Look for the JSON request the page makes; otherwise drive a browser with Playwright.

**Interview question 17.6:** How do you make a crawler safe to restart?

### Answer

Record visited URLs, write results with a unique key and upsert, and save progress as you go.

### Scenario-based

**Interview question 17.7:** A site starts answering 429. What should the scraper do?

### Answer

Slow down, honour `Retry-After`, use increasing delays with a limit, and reconsider whether an API or permission is needed.

**Interview question 17.8:** A nightly scraper reports success but saves nothing. How do you prevent this?

### Answer

Validate the results, fail when the count is zero or far below normal, and alert.

### Tricky

**Interview question 17.9:** What does the following code print, and why?

```python
from bs4 import BeautifulSoup

p = BeautifulSoup("<p>Hi <b>there</b></p>", "html.parser").p
print(p.string, "|", p.get_text())
```

### Answer

It prints the line below. `.string` is `None` when a tag has more than one child, while `get_text()` joins all the text.

```text
None | Hi there
```

**FAQ 17.1:** Is web scraping legal?

**Answer:** It depends on the site's terms, the data and the country. Get advice for commercial or personal data.

**FAQ 17.2:** Do `?` placeholders work for table names?

**Answer:** No. They are only for values.

## 17.17 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| No timeout | `timeout=10` |
| Wrong encoding gives `Â£` | Parse `response.content` |
| Relative links saved | `urljoin` |
| Function forgets to `return` | Return the data and test it |
| Endless loop dies on one error | Catch and log inside the job |
| Building SQL with f-strings | `?` placeholders |

**Revision:** fetch politely, parse defensively, validate the result, save with the right encoding.

## References

- [Requests documentation](https://requests.readthedocs.io/)
- [Beautiful Soup documentation](https://www.crummy.com/software/BeautifulSoup/bs4/doc/)
- [`urllib.robotparser`](https://docs.python.org/3/library/urllib.robotparser.html), [`sqlite3`](https://docs.python.org/3/library/sqlite3.html)
- [Hacker News API](https://github.com/HackerNews/API)
- [PyMuPDF](https://pymupdf.readthedocs.io/), [Playwright for Python](https://playwright.dev/python/)

These links were not re-opened for this chapter; library versions come from the package index on the research date.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
