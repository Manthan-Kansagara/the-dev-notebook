---
title: "Embeddings and Vector Search"
description: "Embeddings and Vector Search: a chapter of the Generative AI handbook."
head: [{"tag":"title","content":"Embeddings and Vector Search | Generative AI notes"},{"tag":"style","content":"html:root{--hue:290}"}]
sidebar: {"label":"4. Embeddings and Vector Search","order":5}
---

<nav class="doc-tabs" aria-label="Generative AI documents" data-pagefind-ignore><a href="/generative-ai/handbook/" aria-current="true">Handbook</a><a href="/generative-ai/interview/">Interview</a><a href="/generative-ai/visual/">Visual guide</a><a href="/generative-ai/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Generative_AI_Learning_Handbook.pdf">Handbook PDF</a></p>

## 4.1 Learning objectives

- Explain what an embedding is and why it helps search.
- Calculate cosine similarity, dot product and distance.
- Build a small semantic search.
- Understand vector databases, indexes and metadata filters.
- Know where embeddings fail.

## 4.2 Conceptual explanation

**Keyword search** finds the same words. It misses "money back" when the document says "refund". An **embedding** turns a text into a list of numbers, a **vector**, placed so that texts with related meaning are near each other. Search then means "find the nearest vectors". This is **semantic search**.

**Analogy:** a library where books are shelved by topic and not by title. Books near each other are about similar things.

**[Board]** draws words as points, with related countries and animals near each other, and arrows showing relationships. Real vectors have hundreds or thousands of **dimensions**; a single dimension usually has no readable meaning.

Note the difference from Chapter 1: inside an LLM each **token** gets a vector. An **embedding model** returns one vector for a **whole text**.

## 4.3 Technical fundamentals

### 4.3.1 Measuring closeness

| Measure | Formula idea | Reading |
|---|---|---|
| **Dot product** | multiply pairs and add | Larger is closer; depends on length |
| **Cosine similarity** | dot product divided by both lengths | 1 same direction, 0 unrelated, -1 opposite |
| **Euclidean distance** | straight-line distance | Smaller is closer |

For vectors of length 1, cosine and dot product are equal and all three rank results in the same order. Scores are not probabilities, and their scale differs between models, so never copy a threshold from one model to another.

### 4.3.2 Embedding models

| Model | Default dimensions | Max input tokens |
|---|---|---|
| `text-embedding-3-small` | 1536 | 8192 |
| `text-embedding-3-large` | 3072 | 8192 |

The `dimensions` parameter shortens vectors to save storage, with some loss of quality. If you cut a vector yourself, normalise it again (rescale to length 1).

**Rule:** documents and queries must use the **same model and dimensions**. Changing the model means embedding everything again.

### 4.3.3 Vector databases and indexes

A **vector database** stores vectors with their text and **metadata** (facts about the text, such as page or owner), and finds neighbours quickly.

- **Exact search** compares the query with every vector. Accurate, slow at large scale.
- **Approximate nearest neighbour (ANN)** search uses an index to check only a part. Fast, may miss some.
- **HNSW** is a common index: a layered graph where search jumps from far to near.
- **IVF** groups vectors into clusters and searches the closest clusters.
- **Metadata filtering** restricts results, for example to one user's files. It is also a security control and must be applied by your server.

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-11.webp" width="1129" height="738" loading="lazy" decoding="async" alt="Figure 4.1: Semantic search"></div>

*Figure 4.1: Semantic search*

## 4.4 Code walkthrough

### 4.4.1 02-vector-embeddings/main.py [Repo] (Original)

[See the course code: 02-vector-embeddings/main.py](https://github.com/piyushgarg-dev/genai-cohort-2.0/blob/main/02-vector-embeddings/main.py)

| Line | Explanation |
|---|---|
| `client.embeddings.create` | Calls the embedding endpoint |
| `model="text-embedding-3-small"` | 1536 numbers by default |
| `input=text` | A string or a list of strings |
| `response.data[0].embedding` | The vector |

**Executed:** it printed the whole response object and then `1536`. **Limitations:** it embeds one sentence and compares nothing. The first `print` dumps 1,536 numbers. **Corrected** ending (New, not executed separately):

```python
vector = response.data[0].embedding
print(len(vector), vector[:5], response.usage.total_tokens)
```

## 4.5 Practical examples

All in `embeddings_lab.py` (**New, executed**).

### 4.5.1 Basic: the three measures

```python
# ---- 1. similarity measures
def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

def norm(a):
    return math.sqrt(dot(a, a))

def cosine(a, b):
    return dot(a, b) / (norm(a) * norm(b))

def euclidean(a, b):
    return math.sqrt(sum((x - y) ** 2 for x, y in zip(a, b)))
```

For `[1,2,2]` and `[2,4,4]`: `dot=18.0 cosine=1.000 euclidean=3.000`. Same direction, different length.

### 4.5.2 Intermediate: real embeddings

```python
# ---- 2. embed text
def embed(texts, **options):
    r = client.embeddings.create(model=MODEL, input=texts, **options)
    return [d.embedding for d in r.data], r.usage.total_tokens
```

```text
6 vectors of 1536 numbers, 50 tokens, length 0.9999
cosine(doc0, doc1) = 0.557  The puppy ran after the kitten.
cosine(doc0, doc2) = 0.972  A cat chases a dog in the garden.
cosine(doc0, doc3) = 0.115  Node.js runs JavaScript outside the browser.
256 dims: [0.574, 0.976, 0.22]
```

Document 0 is "A dog chases a cat in the garden." Two lessons:

1. "Puppy ran after the kitten" scores 0.557 with almost no shared words. Meaning is captured.
2. "A **cat** chases a **dog**" scores **0.972**, although it says the opposite. Embeddings are good at topic and weak at who did what to whom. Do not use similarity to check facts.

### 4.5.3 A tiny vector store with filters

```python
# ---- 3. a tiny vector store
class TinyVectorStore:
    def __init__(self):
        self.rows = []

    def add(self, texts, vectors, metadata):
        self.rows += list(zip(texts, vectors, metadata))

    def search(self, query_vector, k=3, where=None):
        rows = [r for r in self.rows
                if not where or all(r[2].get(key) == value for key, value in where.items())]
        scored = [(cosine(query_vector, v), t, m) for t, v, m in rows]
        return sorted(scored, key=lambda s: s[0], reverse=True)[:k]

DOCS = [
    ("A dog chases a cat in the garden.", {"topic": "animals"}),
    ("The puppy ran after the kitten.", {"topic": "animals"}),
    ("A cat chases a dog in the garden.", {"topic": "animals"}),
    ("Node.js runs JavaScript outside the browser.", {"topic": "tech"}),
    ("The fs module reads and writes files.", {"topic": "tech"}),
    ("Our refund window is seven days.", {"topic": "policy"}),
]

if __name__ == "__main__":
    a, b = [1.0, 2.0, 2.0], [2.0, 4.0, 4.0]
    print("--- 1")
    print(f"dot={dot(a, b)} cosine={cosine(a, b):.3f} euclidean={euclidean(a, b):.3f}")

    texts = [t for t, _ in DOCS]
    vectors, used = embed(texts)
    print("--- 2")
    print(f"{len(vectors)} vectors of {len(vectors[0])} numbers, {used} tokens, length {norm(vectors[0]):.4f}")
    for i in (1, 2, 3):
        print(f"cosine(doc0, doc{i}) = {cosine(vectors[0], vectors[i]):.3f}  {texts[i]}")

    short, _ = embed(texts[:4], dimensions=256)
    print("256 dims:", [round(cosine(short[0], short[i]), 3) for i in (1, 2, 3)])

    store = TinyVectorStore()
    store.add(texts, vectors, [m for _, m in DOCS])
    print("--- 3")
    for query, where in [("How do I open a file in JavaScript?", None),
                         ("Can I get my money back?", None),
                         ("Can I get my money back?", {"topic": "tech"})]:
        qv, _ = embed([query])
        print(query, where or "")
        for score, text, _ in store.search(qv[0], k=2, where=where):
            print(f"   {score:.3f}  {text}")
```

```text
How do I open a file in JavaScript?
   0.465  Node.js runs JavaScript outside the browser.
   0.376  The fs module reads and writes files.
Can I get my money back?
   0.347  Our refund window is seven days.
   0.062  The puppy ran after the kitten.
Can I get my money back? {'topic': 'tech'}
   0.032  The fs module reads and writes files.
   0.004  Node.js runs JavaScript outside the browser.
```

- The refund sentence is found without sharing the words "money back".
- For the file question, the best answer (`fs`) ranks **second**. Retrieve several results, and see reranking in Chapter 6.
- With a wrong filter you still get results, just bad ones. **Search always returns something.** Your application must decide when nothing is good enough.

### 4.5.4 Production-oriented: Qdrant

Qdrant is the database in the course repository. Local mode needs no server (Chapter 5 runs it):

```python
from qdrant_client import QdrantClient, models

client = QdrantClient(":memory:")          # or url="http://localhost:6333"
client.create_collection("docs", vectors_config=models.VectorParams(
    size=1536, distance=models.Distance.COSINE))
client.upsert("docs", points=[models.PointStruct(
    id=1, vector=vector, payload={"text": "...", "topic": "policy"})])
hits = client.query_points("docs", query=query_vector, limit=3,
    query_filter=models.Filter(must=[models.FieldCondition(
        key="topic", match=models.MatchValue(value="policy"))])).points
```

A **collection** is a set of **points**; each has an ID, a vector and a **payload** (metadata). **Upsert** inserts or updates.

## 4.6 Architecture and workflows

Indexing happens ahead of time; querying happens per request. In production add: a job that re-indexes changed documents (Chapter 12), stored model name and version with every vector, deletion when the source is deleted, and tenant filters.

**Storage estimate:** 1 million chunks × 1536 numbers × 4 bytes is about 6 GB before index and metadata. 3072 dimensions doubles it.

## 4.7 Modern tools and alternatives

| Option | Strength | Consider when |
|---|---|---|
| Qdrant | Open source, strong filtering, hybrid queries | General RAG |
| pgvector | Vectors inside PostgreSQL | You already run PostgreSQL |
| Pinecone | Fully managed | No wish to operate a database |
| Weaviate, Milvus | Open source, large scale | Large or multimodal collections |
| Chroma | Simple, local | Prototypes |
| Elasticsearch / OpenSearch | Mature keyword and vector search | Search platforms |
| Sentence Transformers | Run embedding models yourself | Privacy or cost |

**[Board]** lists vector database options in the RAG section. Start with what your team can operate. pgvector or Qdrant covers most projects.

## 4.8 Real-world industry use

Document search, support-article suggestion, duplicate-ticket detection, recommendations and RAG.

- **Security:** enforce user and tenant filters on the server. Treat stored vectors as sensitive; they are derived from your text.
- **Cost and latency:** embedding is cheap per request; storage and index memory dominate at scale.
- **Failure:** stale index, mixed models, wrong filters, results below any useful quality.
- **Evaluation:** a list of queries with the documents that should be found (Chapter 6).

## 4.9 Common mistakes and best practices

| Mistake | Best practice |
|---|---|
| Different models for index and query | Store and check the model name |
| Treating score as probability | Measure thresholds on your data |
| Embedding a whole book at once | Chunk (Chapter 5) |
| One request per sentence | Batch a list of inputs |
| Relying on vectors for exact codes | Add keyword search (Chapter 6) |
| Filtering after the top-k | Filter inside the query |

## 4.10 Interview preparation

**Q4.1 · Interview (beginner):** What is an embedding?

A vector representing meaning, so similar texts are close.

**Q4.2 · Interview (beginner):** What is semantic search?

Retrieval by meaning.

**Q4.3 · Interview (intermediate):** What is the difference between cosine similarity and the dot product?

Cosine ignores length; for unit vectors they are equal.

**Q4.4 · Interview (intermediate):** Why would you use a vector database instead of a plain list of vectors?

Fast neighbour search, filtering, persistence and updates.

**Q4.5 · Interview (intermediate):** Why can semantic search fail to find an exact error code?

Rare identifiers carry little learned meaning; keyword search matches them exactly.

**Q4.6 · Interview (advanced):** What trade-off does an HNSW index make?

Memory and build time for fast, approximate search; higher search effort raises recall and latency.

**Q4.7 · Interview (advanced):** How do you change your embedding model without downtime?

Build a new collection alongside, evaluate, then switch queries and delete the old one.

**Q4.8 · Interview (scenario):** A user sees another company's document in search results. What went wrong and how do you fix it?

The tenant filter is missing or applied on the client; enforce it server-side and test it.

**Q4.9 · Interview (scenario):** Search quality dropped after an update. What would you check first?

Check that query and index models match.

## 4.11 FAQs

**Q4.10 · FAQ:** Can an embedding vector be turned back into the original text?

Not directly, but it can leak information; protect it.

**Q4.11 · FAQ:** Are embeddings free to create?

No, they are billed by input tokens, or cost compute if self-hosted.

**Q4.12 · FAQ:** Do more embedding dimensions always give better results?

Not necessarily for your data. Measure.

**Q4.13 · FAQ:** Can images be embedded?

Yes, with multimodal embedding models.

## 4.12 Practice exercises

**P4.1 · Practice:** Compute the cosine similarity of `[1,0]` and `[0,1]`, and of `[1,0]` and `[-1,0]`.

**P4.2 · Practice:** Add a `min_score` argument to `TinyVectorStore.search`.

**P4.3 · Practice: Debugging:** a query vector has 256 numbers and the stored vectors have 1536. What happens when you compare them using `zip`?

**P4.4 · Practice: Code correction:** how would you improve `for t in texts: embed([t])` when there are 1,000 texts?

### 4.12.1 Solutions (New, reviewed but not executed)

*Numbers below refer to the practice questions above: 3 means P4.3.*

**P4.1.** 0 and -1.

```python
# 2
def search(self, query_vector, k=3, where=None, min_score=0.0):
    ...
    return [s for s in sorted(scored, key=lambda s: s[0], reverse=True) if s[0] >= min_score][:k]

# 4
vectors = []
for start in range(0, len(texts), 100):
    batch, _ = embed(texts[start:start + 100])
    vectors += batch
```

**P4.3.** `zip` stops at the shorter list, so you get a number with no meaning and no error. Check lengths and raise.

## 4.13 Chapter summary

- Embeddings turn text into vectors where related meanings are near.
- Compare with cosine similarity; use the same model everywhere.
- Vector databases add indexes, metadata and filtering.
- Search always returns something, and similarity is not truth.

## 4.14 References

- https://developers.openai.com/api/docs/guides/embeddings
- https://qdrant.tech/documentation/
- https://github.com/pgvector/pgvector

## 4.15 Verification report

| Item | Status |
|---|---|
| `02-vector-embeddings/main.py` | **Executed and verified** |
| `embeddings_lab.py` | **Executed and verified** |
| Qdrant snippet in section 4.5.4, corrected ending, exercise solutions | **Reviewed but not executed** (Qdrant local mode itself is exercised in Chapter 5) |
| Model dimensions and limits | **Documentation-based** |
| Index types and database comparison | **General knowledge; not benchmarked** |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [GenAI Cohort 2.0 course code](https://github.com/piyushgarg-dev/genai-cohort-2.0) by Piyush Garg, with corrections and additions.

</div>
