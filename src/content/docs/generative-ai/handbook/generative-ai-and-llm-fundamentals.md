---
title: "Generative AI and LLM Fundamentals"
description: "Generative AI and LLM Fundamentals: a chapter of the Generative AI handbook."
head: [{"tag":"title","content":"Generative AI and LLM Fundamentals | Generative AI notes"},{"tag":"style","content":"html:root{--hue:290}"}]
sidebar: {"label":"1. Generative AI and LLM Fundamentals","order":2}
---

<nav class="doc-tabs" aria-label="Generative AI documents" data-pagefind-ignore><a href="/generative-ai/handbook/" aria-current="true">Handbook</a><a href="/generative-ai/interview/">Interview</a><a href="/generative-ai/visual/">Visual guide</a><a href="/generative-ai/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Generative_AI_Learning_Handbook.pdf">Handbook PDF</a></p>

*Part I: Foundations starts with this chapter.*

**How to read the source labels. [Repo]** comes from the course repository. **[Board]** comes from the course board "Introduction to GenAI". **[Added]** is new material written for this handbook. Code is marked **Original**, **Corrected** or **New**.

## 1.1 Learning objectives

After this chapter you should be able to:

- Explain Generative AI and Large Language Models in plain words.
- Describe how text becomes tokens, then numbers, then a prediction.
- Explain self-attention with an example.
- Tell the difference between training and inference.
- Explain the context window, temperature and hallucination.
- Count tokens in code, call a model, and estimate cost.
- Choose a model for a task using clear criteria.

You need only basic Python: variables, lists, dictionaries, functions and loops.

## 1.2 Conceptual explanation

### 1.2.1 Where Generative AI fits [Added]

A **model** is a program whose behaviour comes from numbers learned from examples, not from rules that a person typed. Traditional software says "if the email contains *lottery*, mark it as spam". A model is shown thousands of spam and normal emails and works out the pattern itself.

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-01.webp" width="1125" height="748" loading="lazy" decoding="async" alt="Figure 1.1: The fields, from widest to narrowest"></div>

*Figure 1.1: The fields, from widest to narrowest*

- **Artificial Intelligence (AI):** the broad goal of software that does tasks needing intelligence.
- **Machine Learning (ML):** AI that learns from data.
- **Deep Learning:** ML using **neural networks** with many layers. A neural network is a long chain of simple calculations; the numbers that control those calculations are called **weights** or **parameters**.
- **Generative AI (GenAI):** models that *create* new content. **[Board]** puts it as "kuch gen kar sakta hai" (it can generate something).
- **Large Language Model (LLM):** a GenAI model for text, trained on very large amounts of it.

A spam filter *classifies* (chooses a label). A generative model *produces* (writes the email).

### 1.2.2 You do not need to be an ML researcher [Board]

The course board separates two roles. **Researchers and ML engineers** build and train models; they need mathematics, statistics and linear algebra, which the course board estimates at about 1.5 years of study. **Developers** use trained models to build applications. This handbook is for the developer role. You still need to know how models behave, because that decides how you design, test and pay for your application.

The analogy: you can be an excellent driver without designing engines, but you should know what fuel the car takes and when the brakes fail.

### 1.2.3 What "GPT" means [Board]

| Letter | Word | Meaning |
|---|---|---|
| G | Generative | It produces new text |
| P | Pre-trained | It already learned from a large text collection before you use it |
| T | Transformer | The neural network design it uses |

GPT is OpenAI's family name. Other LLM families, such as Claude, Gemini and Llama, are also built on Transformer ideas.

### 1.2.4 The one idea behind an LLM

An LLM does one thing: **given some text, it predicts what comes next.**

**[Board]** shows this with "Hello my name is Pi". The model predicts "y". The new text goes back in, it predicts "u", then "s", and so on until the name is complete. (The board uses single letters for clarity. Real models predict **tokens**, which are often whole words or word pieces.)

This loop of predict, append and repeat is called **autoregressive generation**. Answering questions, writing code and translating are all this same loop. The board's translation example, "Hello" to "Namaste", is the task the Transformer was first built for.

**Analogy:** the suggestion bar on your phone keyboard, but trained on far more text and able to look at a very long history.

## 1.3 Technical fundamentals

### 1.3.1 Tokens and tokenization [Board] [Repo]

Computers calculate with numbers, so text must become numbers first.

- A **token** is a piece of text: a word, part of a word, a punctuation mark or a space attached to a word.
- A **tokenizer** splits text into tokens.
- The **vocabulary** is the fixed list of all tokens the tokenizer knows. Each token has an **ID**, its position in that list. The number of entries is the **vocabulary size**.
- **Encoding** is text to IDs. **Decoding** is IDs back to text.

**Real results** from the tokenizer used by GPT-4o (executed; vocabulary size 200,019):

| Text | Characters | Tokens | Pieces |
|---|---|---|---|
| `Hey, Chai Code` | 14 | 5 | `Hey ,  Ch ai  Code` |
| `Hello` | 5 | 1 | `Hello` (ID 13225) |
| `hello` | 5 | 1 | `hello` (ID 24912) |
| `hello` | 6 | 1 | `hello` (ID 40617) |
| `unbelievably` | 12 | 3 | `un bel ievably` |
| `नमस्ते, आप कैसे हैं?` | 20 | 9 | several pieces, one word split into parts |
| A two-line Python function | 31 | 11 | spaces and symbols count too |

What to learn from this:

1. `Hello`, `hello` and  `hello` are **three different tokens**. Case and spaces matter.
2. A token is not a word. "About 4 characters per token" is only a rough guide for English.
3. Other languages and code can use more tokens for the same meaning, which costs more.

**Correction to the board.** It shows "Hey, Chai Code" as `2, 6750, 235269, 122233, 6698`. Treat those as an illustration. With the GPT-4o tokenizer the real IDs are `25216, 11, 1036, 1361, 9441`. Every model family has its own tokenizer, so IDs are never portable.

**How vocabularies are built [Added]. BPE** (Byte Pair Encoding) starts with small units and repeatedly merges the most frequent neighbouring pair. **WordPiece** is similar but chooses merges by a likelihood score. **SentencePiece** is a library that works directly on raw text, treating the space as a symbol.

### 1.3.2 Embeddings: giving numbers meaning [Board]

A token ID is only a label; ID 500 is not "close in meaning" to ID 501. So each ID is converted into an **embedding**, a list of many numbers (a **vector**) learned during training. Tokens used in similar ways get vectors that point in similar directions.

**[Board]** draws this as points on a graph with countries, people and animals in related positions. Picture a map: nearby places are related. A real embedding has hundreds or thousands of dimensions, not two. Chapter 4 covers embeddings and search in detail.

### 1.3.3 Positional encoding [Board]

Compare **[Board]**: "dog chases cat" and "cat chases dog". The tokens are the same, the meaning is opposite. **Positional encoding** adds information about *where* each token is, so the model can tell them apart.

The original Transformer added a fixed wave-shaped pattern to each embedding. Many newer models use a different method called **rotary position embedding (RoPE)**. The purpose is the same.

### 1.3.4 Self-attention [Board]

The meaning of a word depends on its neighbours. **[Board]**: "The **river** bank" and "The **ICICI** bank". **Self-attention** lets each token look at other tokens and mix in information from the relevant ones.

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-02.webp" width="1125" height="532" loading="lazy" decoding="async" alt="Figure 1.2: The word bank takes information from river"></div>

*Figure 1.2: The word bank takes information from river*

Each token produces three vectors:

- **Query (Q):** what am I looking for?
- **Key (K):** what do I offer for matching?
- **Value (V):** the information I pass on.

The formula is `Attention = softmax(Q · Kᵀ / √d) · V`, where `d` is the vector length. In words: compare my query with every key, turn the scores into weights that add to 1, then take the weighted mix of the values. (**Softmax** is the function that turns any list of scores into positive weights adding to 1.)

In GPT-style models a token may only look at **earlier** tokens. This rule is called a **causal mask**; without it the model could peek at the answer it is meant to predict.

**Correction to the board.** It notes "single head". One set of Q, K and V is one **attention head**. Real Transformers use **multi-head attention**: several heads run side by side, and each can learn a different kind of relationship, such as grammar or which noun a pronoun refers to.

### 1.3.5 The Transformer block [Added]

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-03.webp" width="1125" height="563" loading="lazy" decoding="async" alt="Figure 1.3: One Transformer block"></div>

*Figure 1.3: One Transformer block*

A **Transformer** is a stack of repeated blocks. In each block, self-attention lets tokens share information, then a **feed-forward network** processes each token on its own. **Shortcut connections** carry the input past each step so that very deep stacks can still be trained. The design comes from the 2017 paper *Attention Is All You Need*.

The original paper had an **encoder** (reads the input) and a **decoder** (writes the output). GPT-style models keep only the decoder side.

### 1.3.6 Training and inference [Board]

**[Board]** names "2 phases".

|   | Training | Inference |
|---|---|---|
| What happens | The weights are learned | The fixed weights are used to answer |
| Who does it | The model provider | Runs every time you call the model |
| Cost | Extremely high, done rarely | Paid per request |
| Do weights change? | Yes | No |

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-04.webp" width="1125" height="594" loading="lazy" decoding="async" alt="Figure 1.4: The training loop"></div>

*Figure 1.4: The training loop*

**[Board]** pseudo-code: predict, compute the **loss** (a number for how wrong the prediction was), then **backpropagation** (work out how each weight should change to reduce the loss).

**Correction to the board.** It shows `label = "END"`. The label is not always END. At **every position**, the label is the **real next token** of the training text. The special end token is just the last one, and it is how the model learns when to stop.

```text
Training text:  Hello , my name is Piyush [END]
Input so far:   Hello             ->  label: ,
Input so far:   Hello ,           ->  label: my
Input so far:   Hello , my        ->  label: name
...
Input so far:   ... is Piyush     ->  label: [END]
```

**[Added]** Training usually has two stages. **Pre-training** on large text collections teaches language and knowledge. **Post-training** (instruction tuning and human feedback) teaches the model to follow instructions and behave as an assistant.

Calling an API does **not** train the model. If it seems to "remember" your name, your program sent the name again.

### 1.3.7 Context window [Added]

The **context window** is the maximum number of tokens one request can use, counting input, output and any reasoning tokens. **Reasoning tokens** are hidden working-out that some models produce before answering.

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-05.webp" width="1125" height="378" loading="lazy" decoding="async" alt="Figure 1.5: What shares the context window"></div>

*Figure 1.5: What shares the context window*

**The model is stateless:** it keeps nothing between requests. A chat works because your application sends the earlier messages again each time. OpenAI's `previous_response_id` can do the chaining for you, but the earlier tokens are still billed.

For `gpt-6-luna` the published limits are a 1,050,000-token window, up to 922,000 input tokens and up to 128,000 output tokens. The course board's figures (1M, 128K, 200K) describe older models; always check the current model page.

### 1.3.8 Sampling: how the next token is chosen [Added]

The model outputs a score for every token in the vocabulary. Softmax turns the scores into probabilities, and one token is picked.

| Setting | What it does |
|---|---|
| **Temperature** | Divides the scores before softmax. Low: the top token dominates. High: choices spread out |
| **Top-k** | Only the k most likely tokens may be picked |
| **Top-p** | Only the smallest set of tokens whose probabilities reach p may be picked |
| **Max output tokens** | Hard limit on the length of the answer |
| **Stop sequences** | Text that ends generation |
| **Reasoning effort** | On reasoning models, how much hidden working-out to do |

Real numbers for invented scores chai 4.0, coffee 3.0, code 2.0, car 0.5 (executed):

| Temperature | chai | coffee | code | car |
|---|---|---|---|---|
| 0.2 | 0.993 | 0.007 | 0.000 | 0.000 |
| 1.0 | 0.652 | 0.240 | 0.088 | 0.020 |
| 2.0 | 0.466 | 0.282 | 0.171 | 0.081 |

Start low for extraction, classification and code. Go higher for brainstorming. Not every model or mode supports every setting, so check before relying on one.

### 1.3.9 Roles and messages [Repo] [Added]

A chat request is a list of messages, each with a role. **system** (or **developer**) sets the rules, **user** is the person's input, and **assistant** is an earlier model reply. All of it becomes one token sequence that the model continues. Chapter 3 covers prompting.

### 1.3.10 Limitations

- **Hallucination:** fluent but false output. The model is built to produce likely text, not verified truth.
- **Knowledge cutoff:** it knows nothing after its training data ends (18 May 2026 for `gpt-6-luna`).
- **No private knowledge:** it has not seen your documents. Chapter 5 (RAG) solves this.
- **Weak at exact work:** counting letters and long arithmetic can fail, partly because it sees tokens, not characters. Use code or tools (Chapter 7).
- **Not repeatable:** the same input can give different output.
- **Prompt injection:** text inside a document can try to give the model instructions (Chapter 15).

## 1.4 Code walkthrough

### 1.4.1 01-tokenization/main.py [Repo] (Original)

[See the course code: 01-tokenization/main.py](https://github.com/piyushgarg-dev/genai-cohort-2.0/blob/main/01-tokenization/main.py)

| Line or call | Explanation |
|---|---|
| `import tiktoken` | OpenAI's tokenizer library. It runs on your computer and costs nothing |
| `tiktoken.encoding_for_model("gpt-4o")` | Returns the tokenizer that matches that model (`o200k_base`) |
| `text = "Hello, I am Piyush Garg"` | The input string |
| `enc.encode(text)` | Text to a list of token IDs |
| `tokens = [13225, ...]` | Replaces the variable with a typed-in list |
| `enc.decode(tokens)` | IDs back to text |

**Flow:** load tokenizer, encode, print, decode, print.

### Output (executed)

```text
Tokens: [13225, 11, 357, 939, 398, 3403, 1776, 170676]
Decoded Text: Hello, I am Piyush Garg
```

**Limitations and notes.** The code is correct. The typed-in list makes it look as if decoding depends on copying numbers; in real code use `enc.decode(enc.encode(text))`. The GPT-4o *tokenizer* still works although several GPT-4 family *models* are being retired. This script does not tell you the tokenizer of a newer or non-OpenAI model; trust the `usage` numbers returned by the API for billing.

### 1.4.2 A model from scratch in a few lines (New)

This is not a neural network. It only counts which word follows which. It still shows the two phases: **training** builds the table, **inference** uses it in a loop. From `offline_demos.py`:

```python
# ---------------------------------------------------------------- 2. tiny language model
title("2. A tiny next-word model")
corpus = ("i like chai . i like code . i like chai . you like code . "
          "you drink chai . i drink coffee .").split()

follows = defaultdict(Counter)
for current, nxt in zip(corpus, corpus[1:]):   # "training": count what follows what
    follows[current][nxt] += 1

def probabilities(word):
    counts = follows[word]
    total = sum(counts.values())
    return {w: c / total for w, c in counts.items()}

def generate(start, max_words=6):              # "inference": predict, append, repeat
    words = [start]
    while len(words) < max_words and words[-1] != ".":
        options = probabilities(words[-1])
        words.append(max(options, key=options.get))
    return " ".join(words)

print("After 'like':", {w: round(p, 3) for w, p in probabilities("like").items()})
print("Generated:", generate("i"))
```

### Output (executed)

```text
After 'like': {'chai': 0.5, 'code': 0.5}
Generated: i like chai .
```

- `defaultdict(Counter)` makes a counter for each word automatically.
- `zip(corpus, corpus[1:])` pairs each word with the one after it.
- `probabilities` divides each count by the total.
- `max(options, key=options.get)` always takes the most likely word, like temperature 0.

It looks only one word back. An LLM's attention lets it use the whole context, which is the big difference.

### 1.4.3 Softmax and temperature (New)

```python
# ---------------------------------------------------------------- 3. softmax and temperature
title("3. Temperature")

def softmax(scores, temperature=1.0):
    scaled = [s / temperature for s in scores]
    biggest = max(scaled)
    exps = [math.exp(s - biggest) for s in scaled]
    return [e / sum(exps) for e in exps]

tokens, scores = ["chai", "coffee", "code", "car"], [4.0, 3.0, 2.0, 0.5]
for t in (0.2, 1.0, 2.0):
    print(f"T={t}:", {w: round(p, 3) for w, p in zip(tokens, softmax(scores, t))})

random.seed(7)
for t in (0.2, 2.0):
    picks = random.choices(tokens, weights=softmax(scores, t), k=1000)
    print(f"1000 samples at T={t}:", dict(Counter(picks).most_common()))
```

Dividing by a small temperature makes score differences bigger. Subtracting the biggest value before `math.exp` avoids overflow and does not change the result. In 1,000 samples (seed 7), T=0.2 picked chai 996 times; T=2.0 picked it 462 times.

### 1.4.4 Self-attention by hand (New)

```python
# ---------------------------------------------------------------- 4. self-attention
title("4. Self-attention by hand")
words = ["river", "bank"]
# Toy 2-number vectors: [water-ness, money-ness]
vectors = {"river": [2.0, 0.0], "bank": [1.0, 1.0]}

def attend(target):
    q = vectors[target]
    raw = [sum(a * b for a, b in zip(q, vectors[w])) / math.sqrt(len(q)) for w in words]
    weights = softmax(raw)
    mixed = [sum(wt * vectors[w][i] for wt, w in zip(weights, words)) for i in range(len(q))]
    return weights, mixed

weights, mixed = attend("bank")
print("'bank' attends to:", {w: round(x, 3) for w, x in zip(words, weights)})
print("'bank' before:", vectors["bank"], "after:", [round(x, 3) for x in mixed])
```

The vectors are invented (water-ness, money-ness) and Q, K and V are the same vector, to keep it readable.

```text
'bank' attends to: {'river': 0.5, 'bank': 0.5}
'bank' before: [1.0, 1.0] after: [1.5, 0.5]
```

Before attention, "bank" was equally watery and money-related. After looking at "river", it leans clearly toward water. Real models learn separate matrices to produce Q, K and V.

## 1.5 Practical examples

### 1.5.1 Basic: count tokens (New)

```python
import tiktoken

enc = tiktoken.encoding_for_model("gpt-4o")
print(len(enc.encode("Hey, Chai Code")))   # 5
```

### 1.5.2 Intermediate: watch a real model (New, executed against the API)

The full script is `llm_experiments.py`. Its core helper:

```python
def ask(label, messages, max_tokens=120, **extra):
    """One Responses API call with reasoning switched off."""
    return track(label, client.responses.create(
        model=MODEL, input=messages, max_output_tokens=max_tokens,
        reasoning={"effort": "none"}, **extra))
```

`input` is the message list, `max_output_tokens` caps the cost, `reasoning={"effort": "none"}` switches hidden reasoning off, and `response.usage` reports the tokens billed. This uses the **Responses API**; the course repository uses the older **Chat Completions** call, which Chapter 2 compares.

The whole run used **254 input and 86 output tokens**.

**Experiment 1, local count versus billed count.** "Hello, I am Piyush Garg" is 8 tokens locally, but the API billed **14** input tokens. Each request carries extra formatting tokens around your text.

**Experiment 2, statelessness.** Asked "What is my name?" with no history, the model answered "I don't know your name." With the earlier messages included: "Your name is Asha."

**Experiment 3, running out of room.** With `max_output_tokens=16`, a request for 20 fruits returned `status: "incomplete"`, reason `max_output_tokens`, and stopped after "Pineapple". Always check the status.

**Experiment 4, next-token probabilities** (`gpt-4.1-mini`, which returns `logprobs`, the logarithms of the probabilities). "The capital of France is" gave `Paris` with probability 1.0 after rounding. "I deposited money at the" gave `bank` at 1.0.

**Experiment 5, temperature** (`gpt-4.1-mini`, "Invent one name for a chai shop"):

| Temperature | Three answers |
|---|---|
| 0.0 | SpiceSip Chai Lounge · SpiceSip · SpiceSip |
| 1.5 | SpiceSip Chai · ChaiAura · SpiceSiporia |

Note the first row: **temperature 0 is not a guarantee of identical output.**

**Experiment 6.** `gpt-6-luna` accepted `temperature=1.5` with reasoning effort `none`. I did not test other effort levels.

`gpt-4.1-mini` is shut down on 14 January 2027. After that date, experiments 4 and 5 need another model that supports these settings.

### 1.5.3 Production-oriented: stay inside a budget (New)

Chats grow with every turn. A real application must limit what it sends.

```python
# ---------------------------------------------------------------- 5. context budget
title("5. Fit chat history into a token budget")

def count(message):
    return len(enc.encode(message["content"])) + 4   # ~4 tokens of framing: an estimate

def trim_history(messages, budget):
    """Keep the system message and as many of the newest messages as fit."""
    system, rest = messages[0], messages[1:]
    used, kept = count(system), []
    for message in reversed(rest):
        if used + count(message) > budget:
            break
        kept.append(message)
        used += count(message)
    if not kept:
        raise ValueError("The newest message does not fit in the budget")
    return [system, *reversed(kept)], used

history = [{"role": "system", "content": "You are a helpful tutor."}]
for n in range(1, 11):
    history.append({"role": "user", "content": f"Question {n}: explain topic number {n} to me."})

trimmed, used = trim_history(history, budget=60)
print(f"{len(history)} messages -> {len(trimmed)} messages, about {used} tokens")
print("Oldest kept:", trimmed[1]["content"])

def cost_usd(input_tokens, output_tokens, input_price, output_price):
    """Prices are in US dollars per 1 million tokens."""
    return (input_tokens * input_price + output_tokens * output_price) / 1_000_000

# gpt-6-luna standard short-context prices on 2026-12-24
print(f"10,000 requests of 2,000 in + 500 out: ${10_000 * cost_usd(2000, 500, 0.10, 0.50):.2f}")
```

### Output (executed)

```text
11 messages -> 4 messages, about 58 tokens
Oldest kept: Question 8: explain topic number 8 to me.
10,000 requests of 2,000 in + 500 out: $4.50
```

Design points: the system message is never dropped; newest messages are kept first; an oversized message raises a clear error instead of being sent. The `+ 4` per message is an estimate, as experiment 1 shows that framing overhead exists. Dropping old messages loses information; summaries and memory (Chapter 10) do better.

## 1.6 Architecture and workflows

### 1.6.1 From your text to the model's answer

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-06.webp" width="1125" height="1210" loading="lazy" decoding="async" alt="Figure 1.6: The generation pipeline"></div>

*Figure 1.6: The generation pipeline*

### 1.6.2 Where the model sits in an application

```text
User -> Your application -> Model API -> Model
             |    ^
             |    +-- response text, status, token usage
             +-- adds instructions and history, limits size,
                 keeps the API key secret, logs, handles errors
```

The model is one component. Most engineering work is in your application around it.

### 1.6.3 Why long chats get expensive

Turn 1 sends one message. Turn 10 sends the previous nine exchanges plus the new one. Total tokens grow roughly with the **square** of the number of turns if nothing is trimmed. Providers offer **prompt caching**, a lower price for a repeated beginning of a prompt, so put unchanging instructions first. Inside the model, a **KV cache** similarly reuses work already done for earlier tokens during generation.

## 1.7 Models and tools

### 1.7.1 Ways to use an LLM

| Option | Examples | Good | Limits |
|---|---|---|---|
| Hosted proprietary API | OpenAI, Anthropic, Google | Strong models, no servers | Data leaves your system, per-token cost, models get retired |
| Open-weight model, self-hosted | Llama, Mistral, Qwen families | Data stays with you, you control the version | You run GPUs and operations |
| Local, on your machine | Ollama, llama.cpp | Free per call, private, good for learning | Limited by your hardware |
| Unified client | LiteLLM | One interface to many providers | Another dependency; features differ |

**Open-weight** means the trained weights can be downloaded. It does not always mean open source; read the licence.

### 1.7.2 Choosing a model

Decide in this order:

1. **Quality:** write 10 to 50 real examples and test candidates on them.
2. **Latency:** how long can the user wait?
3. **Cost:** tokens per request × requests per month × price.
4. **Context and features:** long documents, images, tools, structured output.
5. **Data rules:** where may the data be processed?
6. **Lifetime:** check the deprecation page.

Start with a small model and move up only when your examples fail.

### 1.7.3 Price example

On 24 December 2026, `gpt-6-luna` costs $0.10 per million input tokens and $0.50 per million output tokens at standard short-context rates (cached input $0.01). Very long prompts cost more. So 10,000 requests of 2,000 input and 500 output tokens cost $2.00 + $2.50 = **$4.50**.

### 1.7.4 Models are retired

This is normal, not an accident. `gpt-4.1` and `gpt-4.1-mini`, used in most of the course repository, shut down on **14 January 2027**, with `gpt-6-luna` listed as the replacement. `gpt-4.1-nano` was shut down on 23 October 2026. Keep the model name in configuration, not scattered through code, and keep test examples to compare the old and new model.

```python
import os

MODEL = os.getenv("LLM_MODEL", "gpt-6-luna")
```

### 1.7.5 Tokenizer tools

| Tool | Use it for |
|---|---|
| `tiktoken` | OpenAI encodings, locally |
| Hugging Face `tokenizers` / `transformers` | Open-weight models |
| Provider token-counting or usage fields | The number that is actually billed |

## 1.8 Real-world industry use

| Application | What the fundamentals decide |
|---|---|
| Support assistant | History must be trimmed; answers must be grounded in company documents |
| Document Q&A | Documents may exceed the window or cost too much, so send only relevant parts (RAG) |
| Invoice data extraction | Low temperature, a fixed output format, validation in code |
| Code assistant | Code is token-heavy; output must be tested, not trusted |
| Multilingual product | Token cost differs by language; test each language |

### A worked design: a support assistant.

- **Data flow:** question, then add system rules and trimmed history, call the model, check status, show the answer, record tokens.
- **Failures:** model unavailable, rate limit, truncated answer, confident wrong answer, retired model.
- **Security:** the API key stays on the server; do not send data the user is not allowed to see.
- **Cost and latency:** both rise with tokens. Cap output and trim input.
- **Evaluation:** a fixed set of questions with expected facts, run after every change.

## 1.9 Common mistakes and best practices

| Mistake | Do this instead |
|---|---|
| Thinking the model remembers you | Send the history; it is stateless |
| Treating output as fact | Verify, cite sources, or check with code |
| Counting words to estimate cost | Count tokens and read `usage` |
| No output limit | Set `max_output_tokens` and check `status` |
| Assuming temperature 0 is deterministic | Test meaning or structure, not exact text |
| Putting the API key in code or Git | Use `.env` locally, listed in `.gitignore`; a secret manager in production |
| Calling an API from browser code with your key | Call from your server |
| Hard-coding model names everywhere | One configuration value |
| Reusing token IDs across models | Use the tokenizer of that model |
| Sending whole documents every time | Send only what is needed |

## 1.10 Interview preparation

### 1.10.1 Beginner

**Q1.1 · Interview (beginner):** What is a large language model (LLM)?

A neural network trained on large amounts of text that predicts the next token. Repeating the prediction produces whole answers.

**Q1.2 · Interview (beginner):** What does the abbreviation GPT stand for?

Generative Pre-trained Transformer: it generates, was trained beforehand, and uses the Transformer design.

**Q1.3 · Interview (beginner):** What is a token in the context of a language model?

A unit of text the model reads and writes, such as a word, word piece or punctuation mark. Each has an ID in the vocabulary.

**Q1.4 · Interview (beginner):** What is the difference between training a model and running inference with it?

Training changes the weights to reduce prediction error. Inference uses fixed weights to generate output.

**Q1.5 · Interview (beginner):** What is hallucination in a language model?

Plausible but false output. The model optimises for likely continuation, and nothing inside it checks facts.

**Q1.6 · Interview (beginner):** What does the temperature setting do when a model generates text?

A number that reshapes next-token probabilities. Lower is more focused, higher is more varied.

### 1.10.2 Intermediate

**Q1.7 · Interview (intermediate):** Why does a model need embeddings after the text has been tokenized?

IDs are arbitrary labels. Embeddings are learned vectors that carry usage and meaning, which calculations can work with.

**Q1.8 · Interview (intermediate):** Why does a Transformer need positional information?

Attention by itself does not know order, so "dog chases cat" and "cat chases dog" would look alike.

**Q1.9 · Interview (intermediate):** What are the query, key and value (Q, K, V) in self-attention?

The query is compared with all keys to get weights; the weights mix the values. The result is a context-aware representation of the token.

**Q1.10 · Interview (intermediate):** Why does a Transformer use multi-head attention instead of a single attention head?

Different heads can learn different relationships at the same time.

**Q1.11 · Interview (intermediate):** Why can the number of tokens you are billed for be larger than your local token count?

The request includes formatting tokens, and possibly tool definitions, history and reasoning tokens.

**Q1.12 · Interview (intermediate):** What takes up space in a model's context window?

System instructions, history, the new input, any retrieved documents and tool definitions, plus reasoning and output tokens.

### 1.10.3 Advanced

**Q1.13 · Interview (advanced):** Why are attention scores divided by the square root of the key dimension (√d)?

Dot products grow with vector length. Large values push softmax to near one-hot weights and make training unstable.

**Q1.14 · Interview (advanced):** What is a causal mask, and why is it used?

It blocks attention to later positions, so training matches generation, where the future does not exist yet.

**Q1.15 · Interview (advanced):** What is the difference between top-k and top-p sampling?

Top-k keeps a fixed number of candidates. Top-p keeps a variable number covering probability mass p, so it narrows when the model is confident.

**Q1.16 · Interview (advanced):** What is a KV cache, and what does it trade off?

Stored keys and values of earlier tokens, so each new token does not recompute them. It speeds generation and uses memory.

**Q1.17 · Interview (advanced):** Why can a model give poor answers even when all the text fits in its long context window?

More irrelevant text means more to distract the model, higher cost and latency. Fitting in the window does not guarantee it is used well.

### 1.10.4 Scenario-based

**Q1.18 · Interview (scenario):** A chatbot forgets the user's name after a page refresh. Why does this happen, and how would you fix it?

The history lived only in the page. Store it on the server and send the relevant part with each request.

**Q1.19 · Interview (scenario):** A model's answers are being cut off mid-sentence. What would you check?

The response status and reason, the output limit, and whether reasoning tokens used up the budget.

**Q1.20 · Interview (scenario):** Your LLM bill has tripled although the number of users is the same. What would you check?

Token usage per request: longer history, larger retrieved context, longer answers, more retries, a model change.

**Q1.21 · Interview (scenario):** A model your product depends on will be retired in a month. What is your plan?

Run your evaluation examples on the replacement, compare quality, cost and latency, check parameter differences, move the name through configuration, release gradually.

## 1.11 FAQs

**Q1.22 · FAQ:** Do I need strong mathematics to build GenAI applications?

No. Know the ideas in this chapter well. You need mathematics to research or train models.

**Q1.23 · FAQ:** Does a language model understand what it says?

It handles patterns in language very capably. Do not assume human understanding; test behaviour.

**Q1.24 · FAQ:** Does the API learn from my messages during a conversation?

No. Weights do not change at inference. Whether a provider may *later* train on your data is a policy question; read their terms.

**Q1.25 · FAQ:** Is a bigger context window always better?

It helps with long inputs, but you pay for what you send, and focused context usually works better.

**Q1.26 · FAQ:** Why does a model miscount the letters in a word?

It receives tokens, not individual characters.

**Q1.27 · FAQ:** Can I get exactly the same answer from a model every time?

Not guaranteed. Low temperature reduces variation.

**Q1.28 · FAQ:** Is a model parameter the same thing as a setting such as temperature?

In ML, "parameters" are the learned weights. Temperature is a request setting, though APIs also call these "parameters".

**Q1.29 · FAQ:** Are all large language models Transformers?

Most widely used ones are based on the Transformer. Other designs are being researched.

## 1.12 Practice exercises

Try each before reading the solutions.

**P1.1 · Practice: Tokens.** Write `token_report(texts)` that returns each text with its token count. Test `"chai"`, `"Chai"` and `" chai"`. Explain the difference.

**P1.2 · Practice: Temperature.** Write `softmax(scores, temperature)`. Handle temperature 0 without dividing by zero.

**P1.3 · Practice: Top-p.** Write `top_p_filter(probs, p)` that keeps the smallest set of most likely tokens reaching `p`, then rescales them to sum to 1.

**P1.4 · Practice: Debugging.** Why does this fail? `enc = tiktoken.get_encoding("gpt-4o")`

**P1.5 · Practice: Debugging.** A chat program calls `ask([{"role": "user", "content": text}])` in a loop, and the model forgets earlier turns. Fix it.

**P1.6 · Practice: Code correction.** `trim = messages[-6:]` is used to limit history. Name two problems.

**P1.7 · Practice: Reasoning.** 50,000 requests a month, each 3,000 input and 300 output tokens, at $0.10 and $0.50 per million. What is the monthly cost?

### 1.12.1 Solutions

*Numbers below refer to the practice questions above: 3 means P1.3.*

**P1.1 to P1.4.** (New, executed) `exercise_solutions.py`:

```python
"""Tested solutions for the Chapter 1 exercises. No API key needed."""
import math

import tiktoken

# Exercise 1
def token_report(texts, model="gpt-4o"):
    enc = tiktoken.encoding_for_model(model)
    return {t: len(enc.encode(t)) for t in texts}

# Exercise 2
def softmax(scores, temperature=1.0):
    if temperature <= 0:
        return [1.0 if s == max(scores) else 0.0 for s in scores]
    exps = [math.exp((s - max(scores)) / temperature) for s in scores]
    return [e / sum(exps) for e in exps]

# Exercise 3: top-p (nucleus) filtering
def top_p_filter(probs, p):
    ranked = sorted(probs.items(), key=lambda kv: kv[1], reverse=True)
    kept, total = {}, 0.0
    for token, prob in ranked:
        kept[token] = prob
        total += prob
        if total >= p:
            break
    return {token: prob / total for token, prob in kept.items()}

# Exercise 4: the fixed tokenizer script
def fixed_roundtrip(text):
    enc = tiktoken.encoding_for_model("gpt-4o")
    return enc.decode(enc.encode(text))

if __name__ == "__main__":
    print(token_report(["chai", "Chai", " chai"]))
    print([round(x, 3) for x in softmax([2.0, 1.0, 0.0], 0.5)])
    print(top_p_filter({"a": 0.5, "b": 0.3, "c": 0.15, "d": 0.05}, 0.75))
    print(fixed_roundtrip("Hello"))
    try:
        tiktoken.get_encoding("gpt-4o")
    except ValueError as error:
        print("Exercise 4 bug reproduces:", str(error).splitlines()[0])
```

### Output

```text
{'chai': 1, 'Chai': 2, ' chai': 1}
[0.867, 0.117, 0.016]
{'a': 0.625, 'b': 0.37499999999999994}
Hello
Exercise 4 bug reproduces: Unknown encoding gpt-4o.
```

Capitals and spaces change the tokens. In exercise 4, `get_encoding` expects an encoding name such as `o200k_base`; for a model name use `encoding_for_model`.

**P1.5.** (New, reviewed but not executed) Keep one list and add both sides:

```python
history = [{"role": "system", "content": "You are a helpful tutor."}]

while True:
    history.append({"role": "user", "content": input("> ")})
    reply = ask(history)            # send everything so far
    print(reply)
    history.append({"role": "assistant", "content": reply})
```

Here `ask` returns the reply text. In production, also trim as in section 1.5.3.

**P1.6.** It can drop the system message, and six messages may still be far too large (or far smaller than allowed) because it counts messages, not tokens. Use the budget function in section 1.5.3.

**P1.7.** Input: 150 million tokens × $0.10 = $15.00. Output: 15 million tokens × $0.50 = $7.50. Total **$22.50**.

## 1.13 Chapter summary

- An LLM predicts the next token, appends it and repeats.
- Text becomes **tokens**, then **IDs**, then **embeddings** with **position**.
- **Self-attention** lets tokens use each other's information; **Transformer blocks** are stacked.
- **Training** learns weights; **inference** uses them.
- The **context window** is limited and the model is **stateless**.
- **Temperature** and **top-p** shape the choice of the next token.
- Output can be wrong. Verify it.
- Count tokens, cap output, watch cost, and expect models to be retired.

### Syntax to remember

```python
enc = tiktoken.encoding_for_model("gpt-4o")
ids = enc.encode("text")
text = enc.decode(ids)

response = client.responses.create(model=MODEL, input=messages, max_output_tokens=200)
response.output_text, response.status, response.usage
```

## 1.14 References

- Vaswani et al., *Attention Is All You Need* (2017): https://arxiv.org/abs/1706.03762
- Hugging Face, tokenizer summary: https://huggingface.co/docs/transformers/en/tokenizer_summary
- tiktoken: https://github.com/openai/tiktoken
- OpenAI, GPT-6 Luna model page: https://developers.openai.com/api/docs/models/gpt-6-luna
- OpenAI, conversation state: https://developers.openai.com/api/docs/guides/conversation-state
- OpenAI, deprecations: https://developers.openai.com/api/docs/deprecations
- The course board "Copy of Introduction to GenAI" and the course repository `piyushgarg-dev/genai-cohort-2.0`

## 1.15 Verification report

| Item | Status |
|---|---|
| `01-tokenization/main.py` | **Executed and verified** |
| Tokenization table, tiny model, temperature, attention, token budget | **Executed and verified** (`offline_demos.py`) |
| API experiments 1 to 6 | **Executed and verified** once on 24 December 2026; model output will vary on a rerun |
| Exercise solutions 1 to 4 | **Executed and verified** |
| Exercise 5 and the short snippets in sections 1.5.1, 1.7.4 and 1.13 | **Reviewed but not executed** as written |
| Model limits, prices, shutdown dates | **Documentation-based**, checked 24 December 2026 |
| Explanations of attention, training and sampling internals, and the tool comparison | **Documentation-based or general knowledge**; only the sources listed above were fetched for this chapter |

**Not covered here, and where it goes:** API keys, streaming and errors (Chapter 2); prompting (Chapter 3); embeddings in depth (Chapter 4).

**Board reading note.** The board was read on screen. Printed text was legible; some handwritten sketches were not, and nothing in this chapter depends on guessing them.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [GenAI Cohort 2.0 course code](https://github.com/piyushgarg-dev/genai-cohort-2.0) by Piyush Garg, with corrections and additions.

</div>
