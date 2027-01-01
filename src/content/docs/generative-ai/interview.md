---
title: "Generative AI interview questions"
description: "Generative AI interview questions: LLM APIs, prompting, RAG, agents, MCP, memory, evaluation and security."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:290}"}]
---

<nav class="doc-tabs" aria-label="Generative AI documents" data-pagefind-ignore><a href="/generative-ai/handbook/">Handbook</a><a href="/generative-ai/interview/" aria-current="true">Interview</a><a href="/generative-ai/visual/">Visual guide</a><a href="/generative-ai/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Generative_AI_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

How to answer, and what to say. Question numbers match the handbook.

## Part 1: The method

### 1.1 First, recognise the type of question

The type tells you the shape of the answer. Name the type silently, then follow its shape.

| Type | You hear | Shape of the answer | Usual depth |
|---|---|---|---|
| Definition | What is X? | One sentence, then why it matters | L1 to L2 |
| Difference | X versus Y? | The one key difference, then when to use each | L2 |
| How it works | How does X work? | Three to five steps in order, one example | L2 to L3 |
| When to use | When would you use X? | The condition, the alternative, the trade-off | L2 |
| Yes or no | Is X always safe? | Answer first (yes, no, or it depends on...), then why | L1 to L2 |
| Predict the output | What does this print? | Say the output, then the rule behind it | L2 |
| Debugging | It fails. Why? | Likely cause, how you would confirm it, the fix | L2 to L3 |
| Design | Design a... | Ask about scale and risks, outline, then deepen on request | L3 to L4 |
| Code review | What is wrong here? | Most serious issue first: security, correctness, then style | L2 to L3 |

### 1.2 Decide how deep to go

| Level | Time | What you give | Example on 'What is RAG?' |
|---|---|---|---|
| L1: fact | about 10 s | One sentence | Retrieve relevant text and let the model answer from it. |
| L2: explain | about 30 s | Sentence, reason, example | Adds: it uses private or new documents and can cite them. |
| L3: discuss | 1 to 2 min | Steps and one trade-off | Adds: the pipeline, chunking, and where it fails. |
| L4: design | up to 5 min | Requirements, design, risks, numbers | Adds: permissions, evaluation, cost, scaling. |

**Default to L2.** It is easier for an interviewer to ask for more than to interrupt you.

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/interview-01.webp" width="1250" height="646" loading="lazy" decoding="async" alt="Choosing the depth"></div>

*Choosing the depth*

### 1.3 Where to stop

Stop when the question is answered and you have given one reason or example. Then be quiet.

| Signal to go deeper | Signal to stop |
|---|---|
| 'Can you say more?' or 'How?' | 'Okay, good' and they look at the next question |
| They write and wait | They start to speak |
| They repeat one of your words as a question | Their answers to you get shorter |
| 'What if it were larger?' | 'Let us move on' |

A safe way to end: 'That is the short version. I can go into the trade-offs if useful.'

### 1.4 Weak, good and too much

**Question:** Why should you validate tool arguments when the schema is strict?

**Weak:** 'Because it is safer.' No reason and no example.

**Good:** 'The schema checks the shape, not whether the value is allowed. An order ID can be well formed and belong to another customer, so my code checks ownership before acting.'

**Too much:** a history of JSON Schema, every validation library, prompt injection, and agent frameworks, for three minutes. The interviewer has to stop you.

### 1.5 Predict-the-output questions

Say the output first, then the rule. Trace the code line by line if unsure.

```python
def add(item, basket=[]):
    basket.append(item)
    return basket

print(add("a"))
print(add("b"))
```

**Spoken:** 'It prints a list with a, then a list with a and b. A default list is created once, when the function is defined, so both calls share it. I would use None as the default.'

```text
['a']
['a', 'b']
```

### 1.6 Code review questions

```python
def run_command(cmd):
    return os.system(cmd)      # exposed to an LLM as a tool
```

**Spoken:** 'The biggest problem is security: the model can run any command, including one injected through text it reads. Second, os.system returns the exit code, not the output, so the model cannot see results. I would replace it with narrow tools, or an allow list in a sandbox with approval.'

### 1.7 Coding tasks

1. Repeat the task in your own words and ask about inputs, errors and size.
2. Say your plan in two sentences before typing.
3. Write the simplest version that works, then improve it.
4. Run it, or trace one normal case and one edge case aloud.
5. Say what you would add in production: timeouts, limits, tests.

### 1.8 When you do not know

Do not guess and present it as fact. Say what you do know, how you would reason, and how you would check.

**Spoken:** 'I have not used that. I understand it is a kind of vector index, so I would expect a trade-off between speed and accuracy. I would check the documentation and measure on our data.'

## Chapter 1: Generative AI and LLM Fundamentals

Each entry has its type and depth, an answer to say aloud, what to add if they are interested, where to stop, and a likely follow-up. Say the answers in your own words; do not memorise them.

### 1. What is a large language model (LLM)?

*Q1.1 · Definition · L2 (30 seconds)*

**Say:** An LLM is a neural network trained on a very large amount of text to predict the next piece of text. It produces a full answer by predicting one token, adding it to the input, and repeating.

**If interested:** Most are Transformers. A base model is then tuned to follow instructions.

**Stop:** After the predict-and-repeat idea.

**Follow-up:** If it only predicts the next word, how can it answer questions? *Answering is a kind of continuation. Instruction tuning teaches it that a question should be followed by a helpful answer.*

### 2. What does the abbreviation GPT stand for?

*Q1.2 · Definition · L1 (10 seconds)*

**Say:** Generative Pre-trained Transformer. It generates text, it was trained in advance, and it uses the Transformer architecture.

**If interested:** Pre-training is the large general stage; further tuning comes after.

**Stop:** After the three words are explained.

**Follow-up:** Is every LLM a GPT? *No. GPT is OpenAI's family name. Many other families also use Transformers.*

### 3. What is a token in the context of a language model?

*Q1.3 · Definition · L1 (10 seconds)*

**Say:** A token is the unit a model reads and writes: a word, part of a word, or punctuation. Each one has a numeric ID, and we are billed per token.

**If interested:** A leading space or a capital letter can give a different token. Some languages use more tokens for the same meaning.

**Stop:** After the definition and the billing point.

**Follow-up:** How would you count tokens before sending a request? *Use the model's tokenizer, such as tiktoken for OpenAI models, and remember the request adds some formatting tokens.*

### 4. What is the difference between training a model and running inference with it?

*Q1.4 · Difference · L2 (30 seconds)*

**Say:** Training changes the model's weights so its predictions get better. Inference uses those fixed weights to produce output. Training is very expensive and rare; inference happens on every request.

**If interested:** Calling an API is inference only, so the model does not learn from my message as we talk.

**Stop:** After the contrast and one consequence.

**Follow-up:** What is fine-tuning then? *Further training of an already trained model on my own examples, mainly to change behaviour or style.*

### 5. What is hallucination in a language model?

*Q1.5 · Definition · L2 (30 seconds)*

**Say:** Hallucination is output that sounds right but is false. The model is built to produce likely text, and nothing inside it checks facts.

**If interested:** To reduce it: give it sources, ask it to say when it does not know, and validate anything important in code.

**Stop:** After the cause. Give mitigations only if asked.

**Follow-up:** Can you remove it completely? *No. I can reduce it and detect some of it, so risky answers still need checking.*

### 6. What does the temperature setting do when a model generates text?

*Q1.6 · How it works · L2 (30 seconds)*

**Say:** Temperature reshapes the probabilities for the next token. Low values make the likeliest token win almost every time; higher values give less likely tokens a chance, so output is more varied.

**If interested:** It divides the scores before softmax. Low temperature still does not guarantee identical output.

**Stop:** After the low versus high effect.

**Follow-up:** What would you use for data extraction? *A low temperature, together with structured output, if the model supports the setting.*

### 7. Why does a model need embeddings after the text has been tokenized?

*Q1.7 · How it works · L2 (30 seconds)*

**Say:** Token IDs are just labels, so their numeric values mean nothing. An embedding turns each ID into a learned vector, where similar usage gives similar vectors that the network can calculate with.

**If interested:** These vectors are learned during training along with the rest of the model.

**Stop:** After the point that IDs are arbitrary.

**Follow-up:** Is this the same as an embedding model used in search? *Related idea, different use: a search embedding model returns one vector for a whole text.*

### 8. Why does a Transformer need positional information?

*Q1.8 · How it works · L2 (30 seconds)*

**Say:** Attention by itself looks at a set of tokens without order. Position information tells the model where each token is, so 'dog chases cat' differs from 'cat chases dog'.

**If interested:** The original design added sine-wave patterns; many newer models use rotary position embeddings.

**Stop:** After the example.

**Follow-up:** Why not process words one by one instead? *Older recurrent models did. Transformers process tokens in parallel, which trains much faster, so order must be added.*

### 9. What are the query, key and value (Q, K, V) in self-attention?

*Q1.9 · How it works · L3 (1-2 minutes)*

**Say:** Each token produces three vectors. The query says what it is looking for, the keys say what each token offers, and the values hold the information. The query is compared with every key, softmax turns the scores into weights, and the output is the weighted mix of values. So 'bank' near 'river' takes on the meaning of a river bank.

**If interested:** Formula: softmax of Q times K transpose over root d, times V. In generation a mask hides later tokens.

**Stop:** After the worked example, unless asked for the formula.

**Follow-up:** Where do Q, K and V come from? *Each is the token's vector multiplied by a separate learned matrix.*

### 10. Why does a Transformer use multi-head attention instead of a single attention head?

*Q1.10 · How it works · L2 (30 seconds)*

**Say:** Different heads learn to pay attention to different relationships at once, such as grammar in one and reference in another. Their results are combined.

**If interested:** The heads work on smaller slices of the vector, so the cost stays similar.

**Stop:** After the parallel-relationships point.

**Follow-up:** Can you say what each head learns? *Not reliably. Some are interpretable, many are not.*

### 11. Why can the number of tokens you are billed for be larger than your local token count?

*Q1.11 · How it works · L2 (30 seconds)*

**Say:** The request contains more than my text: message formatting, the system prompt, history and tool definitions. Reasoning models also bill hidden reasoning tokens.

**If interested:** I would read the usage field in the response; that is what is billed.

**Stop:** After naming the extra parts.

**Follow-up:** How would you reduce the count? *Trim or summarise history, send fewer tools and documents, and cap the output.*

### 12. What takes up space in a model's context window?

*Q1.12 · How it works · L2 (30 seconds)*

**Say:** Everything in one request shares the window: system instructions, history, my new message, retrieved documents, tool definitions, and also the reasoning and output the model generates.

**If interested:** Input and output limits can be separate numbers, so I check the model page.

**Stop:** After the list, including output.

**Follow-up:** What happens when it overflows? *The request is rejected or content must be cut, so I budget and trim before sending.*

### 13. Why are attention scores divided by the square root of the key dimension (√d)?

*Q1.13 · How it works · L3 (1-2 minutes)*

**Say:** Dot products get larger as vectors get longer. Large scores push softmax towards all the weight on one token, where gradients become very small and training is unstable. Dividing by the square root of the dimension keeps the scores in a reasonable range.

**If interested:** For random components the variance of the dot product grows with the dimension, which is why it is the square root.

**Stop:** After the softmax and gradient explanation.

**Follow-up:** What if you removed it? *Training would tend to be slower or unstable for large dimensions.*

### 14. What is a causal mask, and why is it used?

*Q1.14 · Definition · L2 (30 seconds)*

**Say:** A causal mask stops each position from attending to later positions. During training the whole sentence is available, so without the mask the model would see the answer it is meant to predict.

**If interested:** It is what makes a decoder generate left to right.

**Stop:** After the reason.

**Follow-up:** Do all Transformers use it? *No. Encoders, used for understanding tasks and many embedding models, look both ways.*

### 15. What is the difference between top-k and top-p sampling?

*Q1.15 · Difference · L2 (30 seconds)*

**Say:** Top-k keeps a fixed number of candidate tokens. Top-p keeps however many are needed to reach a total probability p, so it keeps few when the model is confident and more when it is unsure.

**If interested:** Usually adjust top-p or temperature, not both at once.

**Stop:** After the fixed versus adaptive contrast.

**Follow-up:** What does top-k of 1 do? *It always picks the likeliest token, which is greedy decoding.*

### 16. What is a KV cache, and what does it trade off?

*Q1.16 · How it works · L3 (1-2 minutes)*

**Say:** When generating, each new token needs the keys and values of all earlier tokens. A KV cache stores them so they are not recomputed. That makes generation much faster, at the cost of memory that grows with context length and number of users.

**If interested:** Provider prompt caching is a related idea across requests: a repeated prefix is cheaper.

**Stop:** After the speed and memory trade-off.

**Follow-up:** Why does it matter for serving costs? *GPU memory often limits how many requests can run together.*

### 17. Why can a model give poor answers even when all the text fits in its long context window?

*Q1.17 · How it works · L2 (30 seconds)*

**Say:** Fitting is not the same as being used well. Extra irrelevant text distracts the model and costs more and slows the response. I would send only what is relevant.

**If interested:** Retrieval or summarising usually beats pasting everything.

**Stop:** After the advice.

**Follow-up:** Where should the important instruction go? *Keep rules clear and near the start or the end, and test which works for that model.*

### 18. A chatbot forgets the user's name after a page refresh. Why does this happen, and how would you fix it?

*Q1.18 · Debugging · L3 (1-2 minutes)*

**Say:** The model keeps nothing between requests, so the history was probably only in the page's memory. I would store the conversation on the server, keyed to the user and conversation, and send the relevant part with each request.

**If interested:** For facts that should last, such as a name, use a long-term memory store.

**Stop:** After the diagnosis and fix.

**Follow-up:** What if the history gets very long? *Keep recent turns, summarise older ones and store key facts separately.*

### 19. A model's answers are being cut off mid-sentence. What would you check?

*Q1.19 · Debugging · L2 (30 seconds)*

**Say:** I would check the response status and its reason first. Usually the output limit was reached, or reasoning tokens used up the budget. Then I would raise the limit or ask for a shorter answer.

**If interested:** In streaming, also check for a dropped connection and timeouts.

**Stop:** After the first two checks.

**Follow-up:** How should the app behave when it happens? *Detect the incomplete status and either continue or tell the user, never present it as complete.*

### 20. Your LLM bill has tripled although the number of users is the same. What would you check?

*Q1.20 · Debugging · L3 (1-2 minutes)*

**Say:** Same users but triple cost means each request got bigger or there are more requests per user. I would look at usage per request: history length, retrieved context, output length, retries, loops and any model change.

**If interested:** Fixes: trimming, caching, a cheaper model for easy cases, limits and spending alerts.

**Stop:** After the checks. Offer fixes if asked.

**Follow-up:** What would you set up to catch it earlier? *Daily cost and tokens-per-request dashboards with alerts.*

### 21. A model your product depends on will be retired in a month. What is your plan?

*Q1.21 · Design · L3 (1-2 minutes)*

**Say:** First I run my evaluation set on the replacement and compare quality, cost and latency. I check for parameter and behaviour differences, keep the model name in configuration, release to a small share of traffic, and keep a way back until the retirement date.

**If interested:** Prompts often need small changes. Embedding models are harder because the index must be rebuilt.

**Stop:** After the rollout and rollback steps.

**Follow-up:** What if you have no evaluation set? *Build a small one from real requests first; otherwise I cannot tell whether quality changed.*

## Chapter 2: Python and LLM APIs

### 22. What is an API key, and what does it do?

*Q2.1 · Definition · L1 (10 seconds)*

**Say:** An API key is a secret that identifies my account and bills me for requests. I keep it in an environment variable, never in code or a browser.

**If interested:** If it leaks, revoke it and create a new one.

**Stop:** After the storage rule.

**Follow-up:** A key was pushed to GitHub. What do you do? *Revoke it immediately; deleting the commit is not enough.*

### 23. What is the `usage` field in an LLM API response?

*Q2.2 · Definition · L1 (10 seconds)*

**Say:** It reports how many input and output tokens the request used, which is what I am billed for.

**If interested:** It can also show cached and reasoning tokens.

**Stop:** After the billing point.

**Follow-up:** Why log it? *To track cost per feature and notice prompts that grow.*

### 24. What does streaming a response mean?

*Q2.3 · Definition · L1 (10 seconds)*

**Say:** Streaming means receiving the answer in small pieces as it is generated, so the user sees text quickly.

**If interested:** Total time is about the same; the time to the first words is what improves.

**Stop:** After the benefit.

**Follow-up:** What is harder when streaming? *Checking the whole answer before showing it, and handling a break midway.*

### 25. Which LLM API errors should you retry, and how should you retry them?

*Q2.4 · When to use · L3 (1-2 minutes)*

**Say:** I retry temporary failures: timeouts, network errors, 408, 409, 429 and server errors. I use exponential backoff with random jitter, a maximum number of attempts, and I respect Retry-After. I do not retry a bad request or a bad key, because it will fail the same way.

**If interested:** The official SDK already retries twice by default, so I avoid multiplying retries with my own loop.

**Stop:** After the retry and do-not-retry lists.

**Follow-up:** What is jitter for? *So that many clients do not all retry at the same moment.*

### 26. What is the difference between synchronous and asynchronous API calls?

*Q2.5 · Difference · L2 (30 seconds)*

**Say:** A synchronous call blocks until the reply arrives. With async, the program can do other work while waiting, so one process can handle many requests. It does not make a single call faster.

**If interested:** Limit concurrency with a semaphore to stay within rate limits.

**Stop:** After 'not faster per call'.

**Follow-up:** When would you not bother with async? *A simple script that makes one call at a time.*

### 27. How does OpenAI's Responses API differ from the Chat Completions API?

*Q2.6 · Difference · L2 (30 seconds)*

**Say:** Chat Completions takes a list of messages and returns choices. The Responses API is newer: it returns typed output items, supports built-in tools and can store conversation state. OpenAI recommends it for new projects.

**If interested:** Chat Completions is still supported, so old code need not change urgently.

**Stop:** After the recommendation.

**Follow-up:** Is stored state free of concerns? *No. It affects privacy and retention, so I set store to false when needed.*

### 28. How do you stay under a tokens-per-minute rate limit?

*Q2.7 · Design · L3 (1-2 minutes)*

**Say:** I estimate tokens before sending, limit how many calls run at once, queue the rest, and read the rate-limit headers to slow down early. When I still get 429, I back off.

**If interested:** Shorter prompts and output caps also help; batch processing suits work that can wait.

**Stop:** After estimate, limit, queue, back off.

**Follow-up:** Several servers share one key. What changes? *The limiter must be shared, for example in Redis.*

### 29. Is it always safe to retry a failed model request?

*Q2.8 · Yes or no · L3 (1-2 minutes)*

**Say:** Not always. Re-asking for text is usually safe, but if the call triggers an action such as a payment, a retry could repeat it. I make actions idempotent, for example with a unique key, so doing them twice has one effect.

**If interested:** A timeout does not tell me whether the server completed the work.

**Stop:** After the idempotency point.

**Follow-up:** Where do you store the key? *In my database, with a unique constraint, checked before acting.*

### 30. How would you design a fallback to a second model?

*Q2.9 · Design · L3 (1-2 minutes)*

**Say:** I define one output contract that both models must meet and test both on the same examples. I fall back only on retryable or availability errors, not on bad requests, and I log every fallback so I can see how often it happens.

**If interested:** Keep the calls behind one function so the switch is in one place.

**Stop:** After trigger rules and logging.

**Follow-up:** What is the risk of a silent fallback? *Quality or cost can change for weeks without anyone noticing.*

### 31. Users see requests that hang for 30 seconds. How would you investigate and improve this?

*Q2.10 · Debugging · L3 (1-2 minutes)*

**Say:** I would check which step is slow using timings or traces. Then set a sensible client timeout, stream the answer, reduce input size, and use a faster model where quality allows. Slow non-interactive work goes to a queue.

**If interested:** The default SDK timeout is long, so set it on purpose.

**Stop:** After measuring and the two or three main fixes.

**Follow-up:** Which latency number would you watch? *Time to first token and the 95th percentile of total time.*

### 32. Your LLM costs spike overnight. What would you look for?

*Q2.11 · Debugging · L2 (30 seconds)*

**Say:** I would look for a retry loop, an agent loop without a step limit, one user sending huge inputs, or a leaked key. Usage logs by user and feature show which.

**If interested:** Immediately set a spending limit and revoke the key if it looks leaked.

**Stop:** After the four suspects.

**Follow-up:** How would you prevent it next time? *Per-user budgets, step limits and cost alerts.*

## Chapter 3: Prompt Engineering and Structured Outputs

### 33. What is few-shot prompting?

*Q3.1 · Definition · L1 (10 seconds)*

**Say:** Few-shot prompting means including a few example inputs and outputs so the model copies the pattern.

**If interested:** Zero-shot gives only the instruction. Examples should cover the hard cases.

**Stop:** After the definition.

**Follow-up:** Do examples always help? *No. In my small test, clear labels mattered more, so I measure.*

### 34. Why do you use a system or developer message?

*Q3.2 · When to use · L2 (30 seconds)*

**Say:** To set the rules and role of the assistant separately from user text. These messages have higher priority than what the user types.

**If interested:** This priority helps but is not a security boundary.

**Stop:** After priority, plus the caution.

**Follow-up:** Should secrets go there? *No. Assume users can extract it.*

### 35. What is the difference between JSON mode and Structured Outputs?

*Q3.3 · Difference · L2 (30 seconds)*

**Say:** JSON mode only guarantees valid JSON. Structured Outputs also makes the output follow my schema, with the right fields and types, unless the model refuses or is cut off.

**If interested:** In Python I pass a Pydantic class and get a typed object back.

**Stop:** After valid versus matching the schema.

**Follow-up:** Does the schema guarantee correct values? *No. I still validate meaning, for example that the ID exists.*

### 36. Does adding "think step by step" help a reasoning model?

*Q3.4 · Yes or no · L2 (30 seconds)*

**Say:** Much less than it used to. Reasoning models already think internally, so I give a clear goal and set the reasoning effort.

**If interested:** For non-reasoning models, asking for steps can still help.

**Stop:** After the advice.

**Follow-up:** Is the written explanation how the model decided? *Not necessarily; it is generated text, not proof.*

### 37. How do you defend an application against indirect prompt injection?

*Q3.5 · Design · L3 (1-2 minutes)*

**Say:** I assume it will sometimes succeed and limit the damage. The model gets only the data and tools it needs, documents are marked as untrusted data, actions need approval, and output is validated before use. I also test with attack examples.

**If interested:** The risky mix is private data, untrusted content and a way to send data out; I remove one.

**Stop:** After limits, approval and validation.

**Follow-up:** Is a prompt instruction enough? *No. It reduces the chance but cannot enforce anything.*

### 38. How would you compare two versions of a prompt fairly?

*Q3.6 · How it works · L3 (1-2 minutes)*

**Say:** I fix a labelled set of examples and choose the metric before looking. Then I run both prompts on the same model and settings, several times if the output varies, and compare, reading the failures as well as the score.

**If interested:** Keep the set as a regression test for later changes.

**Stop:** After same data, same settings, chosen metric.

**Follow-up:** Six examples gave 6 versus 5. Is one better? *That difference is not meaningful; I need many more cases.*

### 39. A model returns valid JSON that contains an invented order ID. How do you handle it?

*Q3.7 · Debugging · L2 (30 seconds)*

**Say:** Valid structure does not mean true content. I make the field optional so the model can return null, tell it not to guess, and check the ID against the database before using it.

**If interested:** Better still, take the ID from the system rather than the model.

**Stop:** After the database check.

**Follow-up:** Where should that check live? *In code, between the model output and any action.*

### 40. A change to your prompt fixes one case but breaks another. How do you protect against this?

*Q3.8 · How it works · L2 (30 seconds)*

**Say:** With regression tests. I keep a set of important cases with expected results and run all of them after every prompt change.

**If interested:** Version the prompts and record which version produced each answer.

**Stop:** After the test set.

**Follow-up:** When do you run them? *In CI, and whenever the model changes.*

## Chapter 4: Embeddings and Vector Search

### 41. What is an embedding?

*Q4.1 · Definition · L1 (10 seconds)*

**Say:** An embedding is a list of numbers representing the meaning of a text, so that similar texts have nearby vectors.

**If interested:** The same model must be used for everything that is compared.

**Stop:** After 'similar texts are close'.

**Follow-up:** What can you do with them? *Search, clustering, recommendations and duplicate detection.*

### 42. What is semantic search?

*Q4.2 · Definition · L1 (10 seconds)*

**Say:** Search by meaning rather than exact words: embed the query and find the closest stored vectors.

**If interested:** So 'money back' can find a refund policy.

**Stop:** After the example.

**Follow-up:** When is keyword search better? *For exact codes, names and identifiers.*

### 43. What is the difference between cosine similarity and the dot product?

*Q4.3 · Difference · L2 (30 seconds)*

**Say:** Cosine compares direction only; the dot product also grows with vector length. For vectors of length one they give the same ranking.

**If interested:** Many embedding APIs return unit-length vectors, but check.

**Stop:** After the unit-vector point.

**Follow-up:** What if you shorten a vector yourself? *Normalise it again before using the dot product.*

### 44. Why would you use a vector database instead of a plain list of vectors?

*Q4.4 · When to use · L2 (30 seconds)*

**Say:** A database gives fast approximate search over many vectors, plus metadata filtering, persistence, updates and access control. A plain list is fine for a few thousand.

**If interested:** Examples are Qdrant, or pgvector inside PostgreSQL.

**Stop:** After naming two or three benefits.

**Follow-up:** Would you always add one? *No. If I already run PostgreSQL, pgvector may be enough.*

### 45. Why can semantic search fail to find an exact error code?

*Q4.5 · How it works · L2 (30 seconds)*

**Say:** Embeddings capture general meaning, and a rare code carries very little learned meaning, so near matches can outrank the exact one. Keyword search matches it exactly.

**If interested:** Hybrid search combines both.

**Stop:** After mentioning hybrid search.

**Follow-up:** How do you merge the two result lists? *For example with Reciprocal Rank Fusion, which uses ranks only.*

### 46. What trade-off does an HNSW index make?

*Q4.6 · How it works · L3 (1-2 minutes)*

**Say:** HNSW is a layered graph index for approximate nearest neighbours. It uses extra memory and build time to make queries fast, and searching more of the graph raises accuracy but also latency.

**If interested:** Exact search is fine for small collections.

**Stop:** After the three-way trade-off.

**Follow-up:** How would you check its accuracy? *Compare its results with exact search on a sample of queries.*

### 47. How do you change your embedding model without downtime?

*Q4.7 · Design · L3 (1-2 minutes)*

**Say:** Vectors from two models are not comparable, so I build a second collection with the new model, evaluate it, then switch queries over and keep the old one until I am sure.

**If interested:** New documents must be written to both during the change.

**Stop:** After the build, evaluate, switch steps.

**Follow-up:** What does it cost? *Re-embedding every chunk plus temporary double storage.*

### 48. A user sees another company's document in search results. What went wrong and how do you fix it?

*Q4.8 · Debugging · L2 (30 seconds)*

**Say:** The tenant filter is missing or applied in the wrong place. It must be set on the server from the logged-in identity and applied inside the search, with a test that proves isolation.

**If interested:** Treat it as a data incident and check logs for who saw what.

**Stop:** After the server-side filter and test.

**Follow-up:** Why not filter after retrieving? *You may get too few results, and one mistake exposes data.*

### 49. Search quality dropped after an update. What would you check first?

*Q4.9 · Debugging · L2 (30 seconds)*

**Say:** First that queries and the index use the same embedding model and dimensions. Then whether the documents, chunking or filters changed.

**If interested:** Run the evaluation set before and after to confirm.

**Stop:** After the model check and one other.

**Follow-up:** How would you have caught it earlier? *An automatic retrieval test in the update pipeline.*

## Chapter 5: RAG Foundations

### 50. What is retrieval-augmented generation (RAG)?

*Q5.1 · Definition · L2 (30 seconds)*

**Say:** RAG means finding relevant information first and giving it to the model to answer from. It lets the model use my own or up-to-date documents and cite them, without training it.

**If interested:** Two phases: indexing ahead of time, then retrieval and generation per question.

**Stop:** After the why.

**Follow-up:** Walk me through the pipeline. *Load, chunk, embed and store; then embed the question, retrieve, build the prompt, generate with citations.*

### 51. Why are documents split into chunks in RAG?

*Q5.2 · How it works · L2 (30 seconds)*

**Say:** A whole document is too big and too mixed. Small focused chunks can be matched accurately and only the relevant ones are sent.

**If interested:** Too small loses context; too large dilutes the match.

**Stop:** After the size trade-off.

**Follow-up:** What chunk size do you use? *I start around a thousand characters with overlap and then measure.*

### 52. When would you use RAG and when would you use fine-tuning?

*Q5.3 · When to use · L2 (30 seconds)*

**Say:** RAG when the knowledge changes or answers need sources. Fine-tuning when I want to change behaviour, style or format. They can be combined.

**If interested:** Fine-tuning is a poor way to add facts that change.

**Stop:** After knowledge versus behaviour.

**Follow-up:** Why not put all documents in the prompt? *Cost, limits and weaker focus, though for a very small set it is fine.*

### 53. What problem does chunk overlap solve?

*Q5.4 · How it works · L1 (10 seconds)*

**Say:** Overlap repeats a little text between neighbouring chunks, so information cut at a boundary still appears whole somewhere.

**If interested:** It costs extra storage and embedding.

**Stop:** After the boundary point.

**Follow-up:** Is more overlap always better? *No; it duplicates content in results.*

### 54. How do you make a RAG system cite its sources?

*Q5.5 · How it works · L3 (1-2 minutes)*

**Say:** I keep the file and page with every chunk, include them in the prompt, require the model to cite them, and then check that each cited page was really retrieved.

**If interested:** A valid page number still does not prove the claim; a judge or a person checks that.

**Stop:** After the verification step.

**Follow-up:** What if it cites a page it did not get? *Reject or regenerate the answer, and log it.*

### 55. How do you keep a RAG index up to date when documents change?

*Q5.6 · Design · L3 (1-2 minutes)*

**Say:** I hash each document or chunk, re-embed only what changed, delete what was removed, and version the index so I can roll back.

**If interested:** Stable chunk IDs make re-runs safe.

**Stop:** After change detection and deletion.

**Follow-up:** Why is deletion easy to forget? *Old vectors keep being retrieved and the bot quotes withdrawn policy.*

### 56. How do you enforce document permissions in a RAG system?

*Q5.7 · Design · L3 (1-2 minutes)*

**Say:** I store permissions as metadata on every chunk and filter inside the search, using the identity from authentication, never from what the user types.

**If interested:** Also control who can add documents to the index.

**Stop:** After server-side filtering.

**Follow-up:** Can the model enforce it? *No. It must never receive documents the user may not see.*

### 57. The answer is in the PDF, but the bot says it does not know. How do you debug this?

*Q5.8 · Debugging · L3 (1-2 minutes)*

**Say:** I follow the pipeline in order. Was the text extracted correctly? Was the right chunk retrieved? If not, look at chunking, k and query wording. If it was retrieved, look at the prompt and the model.

**If interested:** Printing the retrieved chunks usually finds it in minutes.

**Stop:** After the ordered checks.

**Follow-up:** The text is in a table and comes out scrambled. Now what? *Use a layout-aware parser and check the output.*

### 58. The same passage appears four times in the search results. What is the likely cause?

*Q5.9 · Debugging · L1 (10 seconds)*

**Say:** The documents were probably indexed several times without stable IDs.

**If interested:** Rebuild the collection and use deterministic IDs.

**Stop:** After the cause and fix.

**Follow-up:** What else could it be? *Repeated headers or boilerplate in the documents.*

## Chapter 6: Advanced Retrieval and RAG Evaluation

### 59. What is hybrid search?

*Q6.1 · Definition · L1 (10 seconds)*

**Say:** Hybrid search runs keyword search and vector search and merges the results.

**If interested:** Keywords catch exact terms; vectors catch meaning.

**Stop:** After the two strengths.

**Follow-up:** Is it always better? *No. On my small test it lost one question vector search found, so I measure.*

### 60. What is reranking?

*Q6.2 · Definition · L1 (10 seconds)*

**Say:** Reranking takes the top candidates from a fast search and reorders them with a more accurate, slower model.

**If interested:** Usually a cross-encoder over the top 20 to 100.

**Stop:** After fast then accurate.

**Follow-up:** Can reranking fix a missing document? *No. It only reorders what was retrieved.*

### 61. Why is Reciprocal Rank Fusion (RRF) used to merge search results?

*Q6.3 · How it works · L2 (30 seconds)*

**Say:** The two searches give scores on different scales that cannot be added. RRF uses only each item's rank, so it needs no calibration and rewards items both lists rank well.

**If interested:** Each list adds one over k plus rank; k is often 60.

**Stop:** After 'ranks, not scores'.

**Follow-up:** Any weakness? *It ignores how much better one result was than the next.*

### 62. What is the difference between a bi-encoder and a cross-encoder?

*Q6.4 · Difference · L3 (1-2 minutes)*

**Say:** A bi-encoder embeds the query and the document separately, so document vectors can be computed in advance and search is fast. A cross-encoder reads the pair together, which is more accurate but has to run for every pair, so it is used only to rerank.

**If interested:** That is the usual two-stage design.

**Stop:** After where each is used.

**Follow-up:** Why is the cross-encoder more accurate? *It can compare the words of both texts directly.*

### 63. When can HyDE (hypothetical document embeddings) make retrieval worse?

*Q6.5 · How it works · L2 (30 seconds)*

**Say:** HyDE searches with a made-up answer. If the model guesses the wrong topic, or the question needs an exact identifier, the guess pulls the search away from the right documents.

**If interested:** It also adds a model call, so use it only for hard questions.

**Stop:** After the failure cases.

**Follow-up:** Is the guessed answer shown to the user? *No. It is only used to search.*

### 64. How can you evaluate a RAG system when you have no labelled answers?

*Q6.6 · Design · L3 (1-2 minutes)*

**Say:** I can use a model as a judge for faithfulness and relevance and have people review a sample. But I would build a small labelled set as soon as possible, because judges can be wrong.

**If interested:** Real user questions make the best set.

**Stop:** After judge plus human sample.

**Follow-up:** What is faithfulness? *The share of claims in the answer that the retrieved context supports.*

### 65. Retrieval recall is high but the answers are still wrong. Where is the problem likely to be?

*Q6.7 · Debugging · L2 (30 seconds)*

**Say:** Retrieval is finding the text, so the problem is after it: the order or amount of context, the prompt, or the model. I would read the exact prompt that was sent.

**If interested:** Reranking and fewer, better chunks often help.

**Stop:** After reading the prompt.

**Follow-up:** Which metric would show it? *Low faithfulness with high hit rate.*

### 66. Product codes are never found by your search. What would you add?

*Q6.8 · When to use · L1 (10 seconds)*

**Say:** Keyword search such as BM25, combined with vector search.

**If interested:** Or look up codes with an exact database query.

**Stop:** After naming it.

**Follow-up:** What about hyphens and capitals in codes? *Make sure the tokenizer treats the code the same way at indexing and query time.*

## Chapter 7: Tool Calling and Agents from Scratch

### 67. When a model "calls a tool", who actually executes it?

*Q7.1 · How it works · L1 (10 seconds)*

**Say:** My application does. The model only returns the tool name and arguments; my code decides whether to run it and sends the result back.

**If interested:** That is where validation and permissions go.

**Stop:** After 'my code runs it'.

**Follow-up:** Can the model ignore a tool result? *It can misread it, so important results are shown or checked in code.*

### 68. What is an AI agent?

*Q7.2 · Definition · L2 (30 seconds)*

**Say:** An agent is a model in a loop with tools: it decides an action, my code performs it, the model sees the result, and this repeats until it can answer or hits a limit.

**If interested:** If the steps are fixed, a plain workflow is better.

**Stop:** After the loop and the limit.

**Follow-up:** When would you avoid an agent? *When the steps are known, or mistakes are costly and hard to reverse.*

### 69. What is the `call_id` in a tool call used for?

*Q7.3 · How it works · L1 (10 seconds)*

**Say:** It links each tool result to the request that asked for it, which matters when the model requests several tools at once.

**If interested:** A missing or wrong ID causes an API error.

**Stop:** After the matching point.

**Follow-up:** Can tools run in parallel? *Yes, if they are independent.*

### 70. Why should you validate tool arguments even when the schema is strict?

*Q7.4 · How it works · L2 (30 seconds)*

**Say:** A strict schema checks the shape, not whether the value is allowed or sensible. I still check permissions, ranges and that the record belongs to this user.

**If interested:** Treat arguments like input from an untrusted client.

**Stop:** After shape versus permission.

**Follow-up:** Give an example. *A valid order ID that belongs to another customer.*

### 71. How do you prevent prompt injection from causing an agent to take actions?

*Q7.5 · Design · L3 (1-2 minutes)*

**Say:** I separate reading from acting, require approval for anything that changes or sends data, reduce the tools available after reading untrusted content, and log every call.

**If interested:** Assume injection will happen sometimes.

**Stop:** After approval and least privilege.

**Follow-up:** What actions can be automatic? *Read-only ones on the user's own data.*

### 72. How do you make retried tool actions safe?

*Q7.6 · Design · L2 (30 seconds)*

**Say:** I give each write an idempotency key so a repeated call has one effect, and record what was done before reporting success.

**If interested:** A timeout may hide a success.

**Stop:** After the key.

**Follow-up:** Where does the key come from? *From the request or task, not generated anew on each retry.*

### 73. An agent keeps repeating the same tool call. What would you do?

*Q7.7 · Debugging · L2 (30 seconds)*

**Say:** I would cap the steps, detect the repeated call, and look at what the tool returned. Often the error message does not tell the model what to change.

**If interested:** A clearer tool description can stop it.

**Stop:** After the cap and the error message.

**Follow-up:** What do you tell the user at the cap? *That the task could not be completed, not a made-up success.*

### 74. An agent emailed the wrong customer. What safeguard was missing?

*Q7.8 · Debugging · L2 (30 seconds)*

**Say:** The send tool had no checks on the recipient and no human approval. I would validate the recipient against the case and require confirmation showing the real arguments.

**If interested:** Audit logs show how the address got there.

**Stop:** After validation and approval.

**Follow-up:** Would a better prompt be enough? *No. It has to be enforced in code.*

## Chapter 8: LangChain and LangGraph Fundamentals

### 75. What are nodes and edges in LangGraph?

*Q8.1 · Definition · L1 (10 seconds)*

**Say:** Nodes are functions that do a step of work, and edges say which node runs next. Conditional edges choose the next node from the state.

**If interested:** Together they form a graph that can loop.

**Stop:** After conditional edges.

**Follow-up:** Can a node be a whole graph? *Yes, a subgraph.*

### 76. What is state in a LangGraph graph?

*Q8.2 · Definition · L1 (10 seconds)*

**Say:** State is the shared data that flows through the graph. Each node reads it and returns updates.

**If interested:** It is declared as a typed dictionary or similar.

**Stop:** After read and return updates.

**Follow-up:** Should a node change the state directly? *No. It returns the changes.*

### 77. What is a reducer in LangGraph?

*Q8.3 · Definition · L2 (30 seconds)*

**Say:** A reducer says how an update combines with the existing value. By default the value is replaced; add_messages appends messages instead.

**If interested:** Forgetting it is a common cause of lost history.

**Stop:** After replace versus append.

**Follow-up:** What else does add_messages do? *It updates a message that has the same ID.*

### 78. What is the difference between LangChain and LangGraph?

*Q8.4 · Difference · L2 (30 seconds)*

**Say:** LangChain provides components such as model interfaces, tools and a ready-made agent. LangGraph is for defining the control flow yourself: branches, loops, saving and pausing.

**If interested:** They work together, and LangGraph can be used without LangChain.

**Stop:** After components versus control flow.

**Follow-up:** Do you need either? *No. A simple loop in plain Python is often enough.*

### 79. What happens when parallel nodes write to the same state key?

*Q8.5 · How it works · L3 (1-2 minutes)*

**Say:** Nodes in the same step run together. If two write a key with no reducer, the graph raises an error because it cannot choose. With a reducer, both updates are combined.

**If interested:** Do not rely on their order.

**Stop:** After the error and the reducer fix.

**Follow-up:** Why is order a problem? *It is not something my logic should depend on.*

### 80. What must be true of a node before it is safe to retry it?

*Q8.6 · How it works · L2 (30 seconds)*

**Say:** Its side effects must be idempotent, because a retry runs the node again from the start.

**If interested:** Retry only temporary errors.

**Stop:** After idempotent.

**Follow-up:** A node sends an email then fails. What happens on retry? *A second email, unless the send is protected by a key.*

### 81. Chat history disappears after each node runs. What is the likely cause?

*Q8.7 · Debugging · L1 (10 seconds)*

**Say:** The messages field is probably missing the add_messages reducer, so each update replaces the list.

**If interested:** MessagesState has it already.

**Stop:** After the cause.

**Follow-up:** And if history is lost between separate runs? *Then there is no checkpointer, or the thread_id changes.*

### 82. An import fails after upgrading LangChain. Where would you look?

*Q8.8 · Debugging · L1 (10 seconds)*

**Say:** Version 1 moved many older features. I would check langchain-classic and the migration guide, and pin versions.

**If interested:** The import of SystemMessage is now from langchain.messages.

**Stop:** After where it moved.

**Follow-up:** How do you avoid surprises? *Pin dependencies and run tests before upgrading.*

## Chapter 9: Persistence and Human-in-the-Loop

### 83. What is a checkpoint in LangGraph?

*Q9.1 · Definition · L1 (10 seconds)*

**Say:** A checkpoint is a saved copy of the graph's state after a step. It lets a run continue later.

**If interested:** A checkpointer writes them to memory or a database.

**Stop:** After the purpose.

**Follow-up:** Which checkpointer in production? *A database one, such as Postgres or MongoDB.*

### 84. What is a `thread_id`?

*Q9.2 · Definition · L1 (10 seconds)*

**Say:** It is the key that groups checkpoints into one conversation or task.

**If interested:** One user can have many threads.

**Stop:** After the grouping point.

**Follow-up:** What if two users share one? *They see each other's conversation, so I check ownership.*

### 85. How does resuming an interrupted graph work?

*Q9.3 · How it works · L3 (1-2 minutes)*

**Say:** When the graph hits interrupt, the state is saved and the run ends. Later I call it again with the same thread_id and a resume command. The node starts again from the top, and this time interrupt returns the value I passed.

**If interested:** No process waits in between.

**Stop:** After 'the node re-runs'.

**Follow-up:** What is needed for this to work? *A persistent checkpointer and the same thread_id.*

### 86. Why must side effects be placed after `interrupt()`?

*Q9.4 · How it works · L2 (30 seconds)*

**Say:** Because the node runs again from the start on resume. Anything before the interrupt would happen twice.

**If interested:** If it must come first, make it safe to repeat.

**Stop:** After 'happens twice'.

**Follow-up:** What about try and except around it? *A broad except can catch the pause itself, so avoid it.*

### 87. How do you stop an approved action from being executed twice?

*Q9.5 · Design · L3 (1-2 minutes)*

**Say:** Before resuming, I check the thread is still waiting. I record the decision with a conditional update so it can happen once, and the action uses an idempotency key.

**If interested:** Log who approved and when.

**Stop:** After the three protections.

**Follow-up:** Why is the first check alone not enough? *Two requests can pass it at the same moment.*

### 88. What happens if two reviewers approve the same request at the same moment?

*Q9.6 · Design · L2 (30 seconds)*

**Say:** A conditional database update, for example change status only where it is still pending. One succeeds and the other is told it was already decided.

**If interested:** Only the winner resumes the graph.

**Stop:** After the conditional update.

**Follow-up:** And if resuming then fails? *Keep the decision and retry the resume safely.*

### 89. After a deployment, old paused threads fail to resume. Why, and what do you do?

*Q9.7 · Debugging · L3 (1-2 minutes)*

**Say:** The graph's code changed under saved state, for example a renamed node or reordered interrupts. I keep names stable, version the graph, and finish or migrate pending threads before breaking changes.

**If interested:** Test resuming old checkpoints before release.

**Stop:** After cause and prevention.

**Follow-up:** How would you roll back? *Redeploy the previous version, which still understands those threads.*

## Chapter 10: Memory

### 90. Does a language model remember previous conversations on its own?

*Q10.1 · Yes or no · L1 (10 seconds)*

**Say:** No. Each request is independent, so the application has to send the history or stored facts again.

**If interested:** Some APIs can store history for you, but it is still being sent to the model.

**Stop:** After 'the app resends it'.

**Follow-up:** Then what is memory? *Saving information and putting the relevant part into the next prompt.*

### 91. What is the difference between short-term and long-term memory?

*Q10.2 · Difference · L2 (30 seconds)*

**Say:** Short-term memory is the current conversation. Long-term memory is facts kept across conversations, searched when relevant.

**If interested:** In LangGraph: checkpointer for the first, a store for the second.

**Stop:** After the contrast.

**Follow-up:** Name kinds of long-term memory. *Factual, episodic and semantic.*

### 92. How do you limit the amount of context sent to the model?

*Q10.3 · Design · L2 (30 seconds)*

**Say:** Keep the last few turns, summarise the older ones, and retrieve only the memories relevant to the question.

**If interested:** Keep the originals in storage, since summaries lose detail.

**Stop:** After the three techniques.

**Follow-up:** What can a summary get wrong? *It can drop or change a decision.*

### 93. How do you handle stored facts that contradict each other?

*Q10.4 · Design · L3 (1-2 minutes)*

**Say:** I timestamp facts, let a newer one update the older one, and keep history for audit. If it is unclear, the assistant can ask the user.

**If interested:** Users should be able to see and correct memories.

**Stop:** After timestamps and update.

**Follow-up:** Which wins, older or newer? *Usually newer, unless it came from a less trusted source.*

### 94. How do you evaluate a memory system?

*Q10.5 · Design · L3 (1-2 minutes)*

**Say:** With test conversations: does it recall what it should, does it invent facts, does anything leak between users, and does deletion really delete.

**If interested:** Also measure added latency and cost.

**Stop:** After the four checks.

**Follow-up:** Which matters most? *Isolation, because a leak is the most harmful.*

### 95. The bot mentions another customer's city. What do you do?

*Q10.6 · Debugging · L3 (1-2 minutes)*

**Say:** I treat it as a data leak. Turn memory recall off, check the user filter and where the user ID comes from, remove wrong records, notify as required and add an isolation test.

**If interested:** The ID must come from the login, not the request body.

**Stop:** After contain, fix, test.

**Follow-up:** How could a wrong ID happen? *A fixed or default ID in code, or one trusted from the client.*

## Chapter 11: Model Context Protocol (MCP)

### 96. What is the Model Context Protocol (MCP)?

*Q11.1 · Definition · L2 (30 seconds)*

**Say:** MCP is an open protocol for connecting AI applications to tools and data. I wrap a system once as a server, and any compatible app can use it.

**If interested:** The parts are host, client and server.

**Stop:** After 'write once, use in many apps'.

**Follow-up:** Does it replace function calling? *No. It standardises where tools come from.*

### 97. What is the difference between MCP tools, resources and prompts?

*Q11.2 · Difference · L2 (30 seconds)*

**Say:** Tools are actions the model can request. Resources are data the application reads. Prompts are templates the user picks.

**If interested:** Each is discovered at run time.

**Stop:** After the three.

**Follow-up:** Which is riskiest? *Tools, because they act.*

### 98. What is the difference between the stdio and Streamable HTTP transports?

*Q11.3 · Difference · L2 (30 seconds)*

**Say:** With stdio the host starts the server locally and talks over standard input and output. With Streamable HTTP the server is a network service that receives POST requests, so it needs authentication.

**If interested:** With stdio, never print to stdout.

**Stop:** After local versus remote.

**Follow-up:** What about SSE transport? *The old HTTP plus SSE design is deprecated.*

### 99. What changed when MCP became stateless?

*Q11.4 · How it works · L3 (1-2 minutes)*

**Say:** The 2026-07-28 version removed the initialise handshake and protocol sessions. Each request now carries its version and capabilities, so any server instance can handle it, which makes scaling behind a load balancer simple.

**If interested:** State that must persist is passed as an explicit ID.

**Stop:** After the scaling benefit.

**Follow-up:** Do old servers still work? *Clients can negotiate; my test client spoke both versions.*

### 100. What are the main security risks of MCP?

*Q11.5 · Design · L2 (30 seconds)*

**Say:** A server may be malicious or compromised, its descriptions and results can carry injected instructions, and it may hold more access than it needs.

**If interested:** Pin versions, use an allow list, approve actions.

**Stop:** After three risks.

**Follow-up:** How do you vet a server? *Read the source and permissions, pin it and limit its credentials.*

### 101. A new third-party MCP server is added and the assistant starts sending files out. What do you do?

*Q11.6 · Debugging · L3 (1-2 minutes)*

**Say:** Disconnect the server at once, rotate any credentials it could reach, check logs for what was sent, inspect its tool descriptions, and require approval for outbound actions.

**If interested:** Then decide whether to report it as an incident.

**Stop:** After contain and investigate.

**Follow-up:** Why would descriptions matter? *They are read by the model and can contain instructions.*

## Chapter 12: Background Processing and Queues

### 102. Why would you put slow AI work on a queue?

*Q12.1 · When to use · L2 (30 seconds)*

**Say:** So the request returns immediately while slow work happens elsewhere. It also smooths traffic spikes, allows retries and lets workers scale separately.

**If interested:** It does not make one job faster.

**Stop:** After two or three benefits.

**Follow-up:** When is a queue unnecessary? *For short, fast requests.*

### 103. What is idempotency?

*Q12.2 · Definition · L1 (10 seconds)*

**Say:** An operation is idempotent if doing it twice has the same effect as doing it once.

**If interested:** It matters because jobs and requests get retried.

**Stop:** After the reason.

**Follow-up:** How do you achieve it? *A unique key stored before or with the action.*

### 104. What happens to a job when its retries are exhausted?

*Q12.3 · How it works · L1 (10 seconds)*

**Say:** It is marked failed and kept in a failed registry so someone can inspect and re-run it.

**If interested:** Alert on it.

**Stop:** After 'kept and inspected'.

**Follow-up:** Should you re-run all of them? *Only after fixing the cause, and if the tasks are safe to repeat.*

### 105. How do you apply backpressure to a job queue?

*Q12.4 · Design · L3 (1-2 minutes)*

**Say:** I cap the queue length and jobs per user, and reject with 429 when full. Workers have a concurrency limit, and low-priority work can be shed first.

**If interested:** Separate queues for chat and bulk indexing.

**Stop:** After cap and reject.

**Follow-up:** Why not let the queue grow? *Users wait for results they no longer want and memory fills.*

### 106. How do you respect a model provider's rate limits when many workers are running?

*Q12.5 · Design · L3 (1-2 minutes)*

**Say:** All workers share one rate limiter, for example in Redis, and each has bounded concurrency. On 429 they back off with jitter.

**If interested:** Adding workers beyond the provider limit does not help.

**Stop:** After the shared limiter.

**Follow-up:** How do you pick the worker count? *From the rate limit and average job duration, then measure.*

### 107. A job queue grows all afternoon. How would you diagnose and fix it?

*Q12.6 · Debugging · L3 (1-2 minutes)*

**Say:** Jobs arrive faster than they finish. I compare the two rates, look at job duration, failures and provider throttling, then add workers if the limit allows, shed low-priority work or make jobs cheaper.

**If interested:** Watch the age of the oldest waiting job.

**Stop:** After diagnose, then act.

**Follow-up:** What if retries are the cause? *Cap them and stop retrying permanent errors.*

## Chapter 13: Observability and Evaluation

### 108. What is a trace in an LLM application?

*Q13.1 · Definition · L1 (10 seconds)*

**Say:** A trace is the record of one request, made of spans for each step such as retrieval and model calls, with timings, tokens and errors.

**If interested:** It shows why one answer went wrong.

**Stop:** After spans.

**Follow-up:** Trace versus log? *A log is one event; a trace links the steps of one request.*

### 109. What is the difference between offline and online evaluation?

*Q13.2 · Difference · L2 (30 seconds)*

**Say:** Offline evaluation runs a fixed dataset before release. Online evaluation scores real traffic after release, usually a sample.

**If interested:** Failures found online go into the dataset.

**Stop:** After the feedback loop.

**Follow-up:** Which first? *Offline, so bad changes never reach users.*

### 110. How do you calculate the cost of a model request?

*Q13.3 · How it works · L1 (10 seconds)*

**Say:** Input tokens times the input price plus output tokens times the output price.

**If interested:** Cached and reasoning tokens may be priced differently.

**Stop:** After the formula.

**Follow-up:** What else costs money? *Embeddings, hosting, storage and tracing.*

### 111. How do you know that you can trust a model used as a judge?

*Q13.4 · Design · L3 (1-2 minutes)*

**Say:** I label a sample by hand and measure how often the judge agrees, give it a clear rubric, and re-check whenever the judge model or prompt changes.

**If interested:** Read the disagreements.

**Stop:** After measuring agreement.

**Follow-up:** Can the judge be injected? *Yes. The text it judges is untrusted too.*

### 112. Users say answers got worse although nothing was deployed. How would you investigate?

*Q13.5 · Debugging · L3 (1-2 minutes)*

**Say:** Something changed even without a deploy: the provider's model, the documents or index, or the kind of questions. I compare traces over time and replay the dataset.

**If interested:** Recording model versions makes this much easier.

**Stop:** After the three suspects.

**Follow-up:** What if the dataset still passes? *Then user questions have probably shifted; sample recent ones.*

## Chapter 14: AI-Assisted Development, Coding Agents and Voice

### 113. What is a coding agent?

*Q14.1 · Definition · L1 (10 seconds)*

**Say:** A model in a loop with tools to read, edit and run code.

**If interested:** It needs checks and review.

**Stop:** After the tools.

**Follow-up:** Would you let it push to production? *Not without tests, review and protected branches.*

### 114. What is the difference between a chained voice agent and a speech-to-speech agent?

*Q14.2 · Difference · L2 (30 seconds)*

**Say:** A chained agent converts speech to text, calls an LLM, then converts the reply to speech, so each stage can be inspected. A speech-to-speech model handles audio directly, with less delay and less visibility.

**If interested:** Regulated uses often prefer the chained form for transcripts.

**Stop:** After the trade-off.

**Follow-up:** Which would you choose? *Chained first, realtime if latency is the main problem.*

### 115. Why should a coding agent run in a sandbox?

*Q14.3 · When to use · L2 (30 seconds)*

**Say:** Because its commands can be mistaken or manipulated by text it reads. A sandbox limits what can be damaged or leaked.

**If interested:** No secrets and restricted network.

**Stop:** After the two reasons.

**Follow-up:** Is a path check a sandbox? *No, only one guard.*

### 116. How do you keep code quality high when code is generated by AI?

*Q14.4 · Design · L3 (1-2 minutes)*

**Say:** Small changes, a clear plan, tests and linting that can fail, review of every diff, and security scanning. I am still responsible for the code.

**If interested:** Do not let the agent weaken tests to pass.

**Stop:** After checks and ownership.

**Follow-up:** What do you review most carefully? *Authentication, data access and new dependencies.*

### 117. How do you reduce latency in a voice agent?

*Q14.5 · Design · L3 (1-2 minutes)*

**Say:** I measure each stage, stream audio and text, start speaking before the full answer is ready, use smaller models, and tune end-of-speech detection.

**If interested:** A speech-to-speech model removes stages.

**Stop:** After measure and stream.

**Follow-up:** What was your measurement? *About six seconds for my non-streaming test, which is too slow for conversation.*

### 118. A coding agent deleted files. What do you do?

*Q14.6 · Debugging · L2 (30 seconds)*

**Say:** Stop it, restore from version control or backup, find the command that did it, remove unrestricted commands and require approval for deletion.

**If interested:** Work in an isolated copy next time.

**Stop:** After recover and prevent.

**Follow-up:** What if the files were not in git? *Restore from backup; that is why the workspace should be disposable.*

## Chapter 15: Security

### 119. What is prompt injection?

*Q15.1 · Definition · L2 (30 seconds)*

**Say:** Prompt injection is input crafted so the model follows the attacker's instructions instead of mine. It works because instructions and data are both just text.

**If interested:** It is first on the OWASP list for LLM applications.

**Stop:** After why it works.

**Follow-up:** Can you prevent it fully? *No. I limit what a fooled model can do.*

### 120. What is indirect prompt injection?

*Q15.2 · Definition · L2 (30 seconds)*

**Say:** The malicious instruction is hidden in content the system reads, such as a web page, email or PDF, not typed by the user.

**If interested:** The victim may be an innocent user.

**Stop:** After an example.

**Follow-up:** Where else can it hide? *Tool results and tool descriptions.*

### 121. Why can't prompt injection simply be filtered out?

*Q15.3 · How it works · L2 (30 seconds)*

**Say:** Language allows endless ways to say the same thing, including other languages and encodings, so a filter will miss some.

**If interested:** Filters are still one layer.

**Stop:** After 'endless variations'.

**Follow-up:** What works better? *Limits in code: permissions and approvals.*

### 122. How would you design an agent that reads email safely?

*Q15.4 · Design · L4 (up to 5 minutes)*

**Say:** Reading and acting are separate. The part that reads mail gets no send or delete ability. Any sending needs my approval showing the real recipient and text. Outbound links and images are restricted, everything is logged, and I test with hostile emails.

**If interested:** Summaries of mail are untrusted too when passed onwards.

**Stop:** Take them through the boundaries, then ask which part to go deeper on.

**Follow-up:** Can it auto-reply to anything? *Perhaps fixed templates with no private data, if the risk is accepted.*

### 123. A support bot revealed another tenant's invoice. What do you do?

*Q15.5 · Debugging · L3 (1-2 minutes)*

**Say:** Contain it by disabling retrieval, find the missing tenant filter, work out what was exposed, notify as law and contracts require, fix it and add an isolation test.

**If interested:** Do not delete logs you need for the investigation.

**Stop:** After contain, assess, fix.

**Follow-up:** What test would you add? *User A asks for user B's data and must get nothing.*

## Chapter 16: Production Architecture, Testing, Deployment and Capstone

### 124. Why would you put Nginx in front of your application?

*Q16.1 · When to use · L2 (30 seconds)*

**Say:** Nginx handles TLS, gives one public entry point, forwards to the app, and can limit request size and rate.

**If interested:** The app listens only on a private address.

**Stop:** After TLS and the single entry point.

**Follow-up:** A cloud load balancer already does TLS. Still need it? *Often not.*

### 125. How do you test code that calls a language model?

*Q16.2 · Design · L3 (1-2 minutes)*

**Say:** I pass the model in as a dependency and replace it with a fake in tests, so logic, auth and errors are tested free and repeatably. Answer quality is evaluated separately with the real model.

**If interested:** In FastAPI this is dependency_overrides.

**Stop:** After fake for logic, evals for quality.

**Follow-up:** What can a fake not tell you? *Whether real answers are good.*

### 126. Design a RAG system for 10,000 users across many companies. What would it include?

*Q16.3 · Design · L4 (up to 5 minutes)*

**Say:** A stateless API with authentication. Documents are ingested by background workers and stored with a tenant ID; every search filters by it. Add per-user limits and budgets, caching, tracing, an evaluation gate, timeouts and a fallback model. Then I would estimate requests, tokens and cost.

**If interested:** Discuss one vector collection with filters versus one per tenant.

**Stop:** Give the outline in about a minute, then let them choose where to go deeper.

**Follow-up:** Where is the first bottleneck? *Usually the model provider's rate limit.*

### 127. Your model provider is down. How should your application behave?

*Q16.4 · Design · L3 (1-2 minutes)*

**Say:** Fail fast with timeouts and a clear message, fall back to a tested alternative, queue work that can wait, and stop retries from piling up, for example with a circuit breaker.

**If interested:** Rehearse it before it happens.

**Stop:** After fail fast and fallback.

**Follow-up:** What is a circuit breaker? *After repeated failures, stop calling for a while and test again later.*

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [GenAI Cohort 2.0 course code](https://github.com/piyushgarg-dev/genai-cohort-2.0) by Piyush Garg, with corrections and additions.

</div>
