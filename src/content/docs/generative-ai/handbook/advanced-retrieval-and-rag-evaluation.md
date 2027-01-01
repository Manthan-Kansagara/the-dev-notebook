---
title: "Advanced Retrieval and RAG Evaluation"
description: "Advanced Retrieval and RAG Evaluation: a chapter of the Generative AI handbook."
head: [{"tag":"title","content":"Advanced Retrieval and RAG Evaluation | Generative AI notes"},{"tag":"style","content":"html:root{--hue:290}"}]
sidebar: {"label":"6. Advanced Retrieval and RAG Evaluation","order":7}
---

<nav class="doc-tabs" aria-label="Generative AI documents" data-pagefind-ignore><a href="/generative-ai/handbook/" aria-current="true">Handbook</a><a href="/generative-ai/interview/">Interview</a><a href="/generative-ai/visual/">Visual guide</a><a href="/generative-ai/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Generative_AI_Learning_Handbook.pdf">Handbook PDF</a></p>

**Source labels: [Repo]** the course repository, **[Board]** the course board, **[Added]** new material. This topic is **not implemented in the course repository**; the course board sketches it under "Advance RAG". All code here is **New**.

## 6.1 Learning objectives

- Use keyword, vector and hybrid search.
- Transform queries: multi-query, step-back, sub-queries, HyDE.
- Rerank results.
- Measure retrieval and answer quality, and choose by evidence.

## 6.2 Conceptual explanation

Basic RAG fails in predictable ways: the user's words differ from the document's, the question is vague or has two parts, the right chunk ranks tenth, or the model adds unsupported claims. Each technique in this chapter fixes a specific failure and adds cost. **Measure first, then add only what helps.**

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-14.webp" width="1129" height="852" loading="lazy" decoding="async" alt="Figure 6.1: An advanced RAG pipeline"></div>

*Figure 6.1: An advanced RAG pipeline*

## 6.3 Technical fundamentals

### 6.3.1 Keyword search: BM25

**BM25** scores a chunk higher when it contains query words, especially rare ones, adjusted for length. It is excellent for names, codes and exact terms, and blind to synonyms.

### 6.3.2 Hybrid search and rank fusion

**Hybrid search** runs vector and keyword search and merges them. Their scores are on different scales, so merge by **rank**. **Reciprocal Rank Fusion (RRF)**: `score = Σ 1 / (k + rank)`. A chunk ranked well by both rises to the top. `k` dampens the advantage of first place; my code uses 60, and Qdrant's server default is 2.

### 6.3.3 Query transformation [Board]

| Method | What it does | Helps when |
|---|---|---|
| **Query rewriting** | Clean or clarify the question | Vague or chatty questions |
| **Multi-query** | Several phrasings, fuse results | Wording mismatch |
| **Sub-queries** | Split a complex question | Two topics at once |
| **Step-back** | Ask a more general question first | Very specific questions need background |
| **HyDE** | Write a hypothetical answer and search with *it* | Short questions unlike the document's style |

**HyDE** means Hypothetical Document Embeddings. The guess may be factually wrong; it is only used to search, never shown.

### 6.3.4 Reranking

A first search is fast but rough. A **reranker** reads the question and each candidate **together** and reorders them. A **cross-encoder** is a model made for this. It is accurate and too slow for millions of chunks, so rerank only the top 10 to 100.

### 6.3.5 Other patterns

- **Parent-child retrieval:** search small chunks, send their larger parent section.
- **Contextual retrieval:** before embedding, prepend a short model-written description of where the chunk sits in its document. Anthropic reported that, on their tests, the share of failed retrievals in the top 20 fell from 5.7% to 3.7% with contextual embeddings, 2.9% adding contextual BM25, and 1.9% adding reranking. Those are their data, not yours.
- **Metadata filtering:** restrict by date, product or permission.
- **LLM as a judge [Board]:** a second model checks the answer; retry or refuse if it fails.

### 6.3.6 Evaluation

Evaluate the two halves separately.

| Metric | Question it answers |
|---|---|
| **Hit rate@k** | Is a correct chunk in the top k? |
| **MRR** (mean reciprocal rank) | How high is the first correct one? (1 if first, 1/2 if second) |
| **Context precision / recall** | Are retrieved chunks relevant, and is everything needed there? |
| **Faithfulness** | What share of the answer's claims does the context support? |
| **Answer relevance** | Does it answer the question? |

You need a **golden set**: questions with their correct pages or answers, made by someone who knows the documents.

## 6.4 Code walkthrough

`advanced_rag.py` reuses the Chapter 5 index.

### 6.4.1 Retrievers

```python
# ---- 1. the three basic retrievers
def dense(question, k):
    return store.similarity_search(question, k=k)

def keyword(question, k):
    return BM25.get_top_n(words(question), CHUNKS, n=k)

def rrf(rankings, k=60):
    """Reciprocal Rank Fusion: score = sum of 1 / (k + rank)."""
    scores, docs = {}, {}
    for ranking in rankings:
        for rank, doc in enumerate(ranking, start=1):
            scores[key(doc)] = scores.get(key(doc), 0) + 1 / (k + rank)
            docs[key(doc)] = doc
    return [docs[i] for i in sorted(scores, key=scores.get, reverse=True)]

def hybrid(question, k):
    return rrf([dense(question, 20), keyword(question, 20)])[:k]
```

`words()` lowercases and keeps letters and digits. `BM25Okapi` is built from all chunks. `rrf` uses page and text as the identity of a chunk, so the same chunk from two lists is counted together. `hybrid` takes 20 from each before fusing.

### 6.4.2 Model-assisted methods

```python
# ---- 2. model-assisted methods
def generate(instructions, text, max_tokens=200):
    return client.responses.create(
        model=rag.MODEL, instructions=instructions, input=text,
        reasoning={"effort": "none"}, max_output_tokens=max_tokens).output_text

class Queries(BaseModel):
    queries: list[str]

def multi_query(question, k):
    r = client.responses.parse(
        model=rag.MODEL, text_format=Queries, reasoning={"effort": "none"}, max_output_tokens=200,
        instructions="Write 3 different search queries for a Node.js course reference.",
        input=question)
    variants = [question, *r.output_parsed.queries[:3]]
    return rrf([dense(v, 10) for v in variants])[:k]

def hyde(question, k):
    guess = generate("Write a short passage, as from a Node.js course, that answers the question.",
                     question, 150)
    return dense(guess, k)

class Ranked(BaseModel):
    best_ids: list[int]

def rerank(question, k):
    candidates = hybrid(question, 12)
    listing = "\n\n".join(f"[{i}] {d.page_content[:700]}" for i, d in enumerate(candidates))
    r = client.responses.parse(
        model=rag.MODEL, text_format=Ranked, reasoning={"effort": "none"}, max_output_tokens=100,
        instructions="Return the ids of the passages that best answer the question, best first.",
        input=f"Question: {question}\n\n{listing}")
    order = [i for i in dict.fromkeys(r.output_parsed.best_ids) if 0 <= i < len(candidates)]
    rest = [i for i in range(len(candidates)) if i not in order]
    return [candidates[i] for i in order + rest][:k]
```

- `multi_query` uses structured output to get three variants and keeps the original.
- `hyde` searches with a generated passage.
- `rerank` asks a language model to order 12 candidates, **an inexpensive stand-in for a cross-encoder**. It removes invalid and repeated IDs, because model output must never be trusted as indexes.

## 6.5 Practical examples

### 6.5.1 Basic to production: measure all methods

```python
# ---- 3. evaluation
GOLD = [
    ("How do I write text into a file?", {"10"}),
    ("How can Express serve static assets like CSS?", {"41", "42"}),
    ("How do I restart my app automatically after editing code?", {"14", "15"}),
    ("How should passwords be stored safely?", {"79", "80"}),
    ("How does a user stay logged in between requests?", {"81", "82", "83"}),
    ("How can people upload a profile picture?", {"92", "93", "94"}),
    ("How do I push live updates to every connected browser?", {"109", "110"}),
    ("How do I turn an address into latitude and longitude?", {"29", "30", "31", "32", "33", "34"}),
    ("socket.io", {"109", "110"}),
    ("How do I put my application online for others?", {"52", "53", "54", "55", "56", "57", "99"}),
]

def evaluate(retriever, k=4):
    hits, reciprocal, misses = 0, 0.0, []
    for question, gold in GOLD:
        pages = [d.metadata["page_label"] for d in retriever(question, k)]
        ranks = [i for i, p in enumerate(pages, start=1) if p in gold]
        if ranks:
            hits += 1
            reciprocal += 1 / ranks[0]
        else:
            misses.append(question)
    return hits / len(GOLD), reciprocal / len(GOLD), misses

class Verdict(BaseModel):
    claims: int
    supported: int

def faithfulness(context, answer):
    r = client.responses.parse(
        model=rag.MODEL, text_format=Verdict, reasoning={"effort": "none"}, max_output_tokens=100,
        instructions="Count the factual claims in the answer and how many the context supports.",
        input=f"<context>\n{context}\n</context>\n<answer>\n{answer}\n</answer>")
    v = r.output_parsed
    return v.supported / v.claims if v.claims else 0.0

if __name__ == "__main__":
    for name, fn in [("dense", dense), ("bm25", keyword), ("hybrid", hybrid),
                     ("hybrid+rerank", rerank), ("multi-query", multi_query), ("hyde", hyde)]:
        hit, mrr, misses = evaluate(fn)
        print(f"{name:14} hit@4={hit:.2f} MRR={mrr:.2f} missed={misses}")

    context = rag.build_context(dense("How do I write text into a file?", 4))
    print("faithful answer :", faithfulness(context, "Use fs.writeFileSync to write text to a file."))
    print("invented answer :", faithfulness(
        context, "Use fs.writeFileSync to write text. It also uploads the file to AWS automatically."))
    store.client.close()
```

**Real results** on your PDF, 10 questions, k = 4 (one run):

| Retriever | Hit rate@4 | MRR | Extra model calls per question |
|---|---|---|---|
| Vector (dense) | 1.00 | 0.82 | 0 |
| BM25 | 0.80 | 0.70 | 0 |
| Hybrid (RRF) | 0.90 | 0.85 | 0 |
| Hybrid + LLM rerank | 0.90 | 0.85 | 1 |
| Multi-query | 1.00 | 0.90 | 1 (plus more searches) |
| HyDE | 1.00 | 0.95 | 1 |

What this shows, and what it does not:

- **Hybrid is not automatically better.** Here it lost one question that vector search found ("push live updates to every connected browser"), because BM25 pulled in chunks with matching words.
- Reranking could not recover it: a chunk that is not among the candidates cannot be reranked.
- HyDE ranked correct pages highest.
- Ten questions is very small. One question moves the hit rate by 0.10. Treat this as a demonstration of the **method**, not a verdict.
- The gold pages were chosen by me using keyword matches and should be reviewed by someone reading the PDF.

### Faithfulness judge

```text
faithful answer : 1.0
invented answer : 0.5     (it added "uploads the file to AWS automatically")
```

A judge is a model too. Check some of its verdicts by hand before trusting the scores.

**Note from the re-run (Appendix A):** multi-query MRR was 0.95 this time, not 0.90, so it tied with HyDE. The other retrieval scores were unchanged.

## 6.6 Architecture and workflows

A sensible order of improvement:

1. Fix parsing and chunking.
2. Add a golden set and measure.
3. Add metadata filters.
4. Try hybrid search, especially if users search codes and names.
5. Add a reranker.
6. Add query transformation for hard questions only.

Each step adds latency. Run independent searches in parallel. Route easy questions down the short path.

## 6.7 Modern tools and alternatives

| Need | Options |
|---|---|
| Keyword search | `rank-bm25` (small), Elasticsearch/OpenSearch, database full-text search |
| Hybrid in the database | Qdrant `query_points` with `prefetch` and RRF or DBSF fusion |
| Rerankers | Cohere Rerank, sentence-transformers cross-encoders, FlashRank |
| Evaluation | Ragas, DeepEval, Langfuse datasets |

Qdrant hybrid query shape (**documentation-based**):

```text
client.query_points(
    collection_name="docs",
    prefetch=[models.Prefetch(query=dense_vector, using="dense", limit=20),
              models.Prefetch(query=sparse_vector, using="sparse", limit=20)],
    query=models.RrfQuery(rrf=models.Rrf()),
    limit=10)
```

Cross-encoder shape (**not executed**; it downloads a model):

```python
from sentence_transformers import CrossEncoder
model = CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2")
scores = model.predict([(question, d.page_content) for d in candidates])
```

Ragas: its older `from ragas.metrics import Faithfulness` style is deprecated in 0.4 and to be removed in 1.0; use `ragas.metrics.collections`.

## 6.8 Real-world industry use

A support search combines BM25 for error codes with vectors for descriptions, filters by product version, and reranks. A legal assistant requires citations and refuses when the judge finds unsupported claims.

- **Security:** filters before retrieval in every branch, including generated queries.
- **Cost and latency:** count model calls per question; cache frequent ones.
- **Monitoring:** track "I don't know" rate, thumbs-down, and re-run the golden set after every change.

## 6.9 Common mistakes and best practices

| Mistake | Best practice |
|---|---|
| Adding every technique | One change, then measure |
| Adding scores of different systems | Fuse by rank |
| Evaluating only final answers | Measure retrieval separately |
| Golden set written by the model alone | Human-checked |
| Tuning on the same questions you report | Keep a held-out set |
| Judge as absolute truth | Spot-check |

## 6.10 Interview preparation

**Q6.1 · Interview (beginner):** What is hybrid search?

Keyword plus vector search.

**Q6.2 · Interview (beginner):** What is reranking?

Reordering candidates with a more accurate scorer.

**Q6.3 · Interview (intermediate):** Why is Reciprocal Rank Fusion (RRF) used to merge search results?

It needs only ranks, so incompatible scores do not matter.

**Q6.4 · Interview (intermediate):** What is the difference between a bi-encoder and a cross-encoder?

A bi-encoder embeds question and document separately and can pre-compute documents; a cross-encoder reads both together, better but slower.

**Q6.5 · Interview (advanced):** When can HyDE (hypothetical document embeddings) make retrieval worse?

When the model's guess drifts to another topic, or for exact identifiers.

**Q6.6 · Interview (advanced):** How can you evaluate a RAG system when you have no labelled answers?

Judge-based faithfulness and relevance, plus sampled human review; labels are still better.

**Q6.7 · Interview (scenario):** Retrieval recall is high but the answers are still wrong. Where is the problem likely to be?

The problem is after retrieval: context order, prompt, or model.

**Q6.8 · Interview (scenario):** Product codes are never found by your search. What would you add?

Add keyword search.

## 6.11 FAQs

**Q6.9 · FAQ:** Which single upgrade improves a RAG system the most?

Often parsing and chunking, then reranking. Your measurements decide.

**Q6.10 · FAQ:** How large should a golden evaluation set be?

Start with 30 to 50 varied questions and grow it from real failures.

## 6.12 Practice exercises

**P6.1 · Practice:** Add five questions to the `GOLD` set after checking their pages in the PDF, then run the evaluation again.

**P6.2 · Practice:** Implement a step-back retriever.

**P6.3 · Practice: Debugging:** `scores[doc] += 1/(k+rank)` fails with `TypeError: unhashable type`. Why?

**P6.4 · Practice:** Compute the mean reciprocal rank (MRR) when the first correct result is at rank 1, at rank 2, and not found.

**P6.5 · Practice:** Make the application refuse to answer when faithfulness is below 0.8.

### 6.12.1 Solutions (New, reviewed but not executed)

*Numbers below refer to the practice questions above: 3 means P6.3.*

```python
# 2
def step_back(question, k):
    broader = generate("Ask one more general question behind this one.", question, 60)
    return rrf([dense(question, 10), dense(broader, 10)])[:k]

# 5
if faithfulness(context, answer_text) < 0.8:
    answer_text = "I could not find a reliable answer in the documents."
```

**P6.3.** A `Document` object cannot be a dictionary key; use an ID or a tuple of strings. **P6.4.** (1 + 0.5 + 0) / 3 = 0.5.

## 6.13 Chapter summary

- Vector, keyword, hybrid; fuse by rank.
- Transform queries for wording mismatch; rerank for ordering.
- Measure retrieval (hit rate, MRR) and answers (faithfulness, relevance).
- On your data, more complex did not always mean better.

## 6.14 References

- https://qdrant.tech/documentation/concepts/hybrid-queries/
- https://www.anthropic.com/news/contextual-retrieval
- https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/

## 6.15 Verification report

| Item | Status |
|---|---|
| `advanced_rag.py`: six retrievers, metrics, judge | **Executed and verified** (one run) |
| Qdrant hybrid, cross-encoder, Ragas | **Documentation-based; not executed** |
| Parent-child, contextual retrieval, sub-queries, step-back | **Explained, not executed**; contextual numbers are Anthropic's |
| Exercise solutions | **Reviewed but not executed** |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [GenAI Cohort 2.0 course code](https://github.com/piyushgarg-dev/genai-cohort-2.0) by Piyush Garg, with corrections and additions.

</div>
