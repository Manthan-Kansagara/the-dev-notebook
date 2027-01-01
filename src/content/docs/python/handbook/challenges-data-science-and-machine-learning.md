---
title: "Challenges: Data Science and Machine Learning"
description: "Challenges: Data Science and Machine Learning: a chapter of the Python handbook."
head: [{"tag":"title","content":"Challenges: Data Science and Machine Learning | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"19. Challenges: Data Science and Machine Learning","order":20}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `challenges/05_data_science/` (1 notebook, 9 scripts, 3 CSV files), and the course board

**Outputs checked with:** Python 3.13, pandas 2.2, NumPy 2.1 and scikit-learn 1.7 on Windows

**Research date:** 2026-12-24 (latest then: pandas 3.1.2, NumPy 2.5.5, scikit-learn 1.10.0)

## 19.1 Scope and setup

The course board asks "Is this a data science course? NOOOO". The aim is to see how Python is used for data work and to build three small models: salary prediction, comment classification and book recommendation.

### The three kinds of task

| Task | Question it answers | Method here |
|---|---|---|
| Regression | How much? | Linear regression |
| Classification | Which class? | TF-IDF + logistic regression |
| Recommendation | What is similar? | TF-IDF + cosine similarity |

### The libraries

| Library | Used for |
|---|---|
| NumPy | fast arrays and mathematics |
| pandas | tables (`DataFrame`) |
| Matplotlib | charts |
| scikit-learn | models |
| Streamlit | a small web page around a model |

The course board lists the ways to get set up: Python from python.org with a `venv`, or **Anaconda**, which ships Python with many data packages.

```bash
uv add numpy pandas matplotlib scikit-learn streamlit jupyterlab
```

## 19.2 Notebooks (`day_01.ipynb`)

The course board contrasts editors (VS Code, Neovim, Helix) working on `.py` files with a **Python Notebook** (`.ipynb`), made of **markdown cells** and **code cells**.

### The cells in your notebook

```text
[markdown]  ### Welcome to Python notebook / ### Day 1 / This is where you can write your notes
[code]      print("hitesh")
[code]      for i in range(5):
                print(f"this value is {i}")
```

### Output of the code cells

```python
print("hitesh")
for i in range(5):
    print(f"this value is {i}")
```

```text
hitesh
this value is 0
this value is 1
this value is 2
this value is 3
this value is 4
```

### Important points

- Cells share one running **kernel**, so variables stay. Running cells out of order gives confusing results; use "Restart and run all".
- An `.ipynb` file is JSON and stores outputs, so it can leak data and is hard to compare in Git.
- Convert to a script with `jupyter nbconvert --to script day_01.ipynb` (the board's `.ipynb` to `.py` arrow).
- Use notebooks to explore and `.py` modules for code that must run reliably.

## 19.3 Creating the salary data (`day_02.py`)

**Course code:** [`challenges/05_data_science/day_02.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/05_data_science/day_02.py)

### Output

```text
Data saved in file ✅
```

**Explanation.** `np.random.seed(42)` makes the random numbers repeatable. The data follows a known rule with noise:

```text
salary = 30000 + years × 6000 + noise (standard deviation 4000)
```

Because we invented the rule, we can later check whether the model finds it.

## 19.4 Linear regression (`day_03.py`)

**Concept.** Linear regression fits the straight line `salary = slope × years + intercept` that keeps the squared errors smallest. The course board shows a table "Years of Exp" and "Salary", writes the input as a list of rows `[[], [], []]`, and notes `model.predict() -> 2D array`.

### Syntax

```text
model = LinearRegression()
model.fit(X, y)          X is 2-D: (rows, features)
model.predict(new_X)
```

**Course code:** [`challenges/05_data_science/day_03.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/05_data_science/day_03.py)

### Output

```text
Model Coefficient (slope) 5806.58
Model INtercept (base salary) 30956.39
```

**Explanation.** `data[["YearsExperience"]]` with **double** brackets gives a table (2-D); single brackets would give a column (1-D), which `fit` rejects for `X`. The slope and intercept are close to the 6000 and 30000 used to create the data. The chart shows points and the fitted line.

### Why the board says "2D array"

```python
import numpy as np
from sklearn.linear_model import LinearRegression

X = np.array([[1], [2], [3]])
for y in (np.array([[10], [20], [30]]), np.array([10, 20, 30])):
    result = LinearRegression().fit(X, y).predict([[4]])
    print(result.shape, result.round(1))
```

```text
(1, 1) [[40.]]
(1,) [40.]
```

The output is 2-D only when `y` was 2-D, as in your code.

**Missing: evaluation.** The model is judged on the same data it learned from. Keep some data aside:

```python
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(1)
years = rng.uniform(0.5, 10, 100).reshape(-1, 1)
salary = 30000 + years[:, 0] * 6000 + rng.normal(0, 4000, 100)
X_train, X_test, y_train, y_test = train_test_split(years, salary, test_size=0.2, random_state=42)
model = LinearRegression().fit(X_train, y_train)
error = mean_absolute_error(y_test, model.predict(X_test))
print(len(X_train), len(X_test), 1000 < error < 6000)
```

```text
80 20 True
```

## 19.5 A web app with Streamlit (`day_04.py`)

Start it with `streamlit run day_04.py`. It starts a web server, so it is shown without running.

**Course code:** [`challenges/05_data_science/day_04.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/05_data_science/day_04.py)

**Explanation.** Streamlit runs the whole script again after every input. `st.number_input` reads a value, `st.success` shows the answer and `st.pyplot` shows the chart.

### Issues

- ⚠️ Because `y` is 2-D, `model.predict(...)[0]` is an array, so the page shows `[54000.…]` with brackets. Use `[0][0]` and format it: `f"{value:,.0f}"`.
- `if years_input:` is false for `0`, so a fresher gets no answer.
- The model is trained again on every input; cache it with `@st.cache_resource` (day 7 does).
- A straight line should not be trusted far outside the data (0.5 to 10 years), yet 50 is allowed.

## 19.6 Creating comment data (`day_05.py`)

The course board lists the ten toxic and ten supportive comments, "Generate some data" and **labeling**: `"Great work" -> support`.

**Course code:** [`challenges/05_data_science/day_05.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/05_data_science/day_05.py)

### Output

```text
✅ Data saved successfully
```

**Explanation.** Fifty times it adds one random toxic and one random supportive comment, so the classes are balanced. There is no seed, so each run gives a different file.

**⚠️ The data has only 20 different sentences**, repeated to make 100 rows. This matters in the next section.

## 19.7 Text classification (`day_06.py`)

**Concept.** **NLP** (natural language processing) is working with human language. A model needs numbers, so the text is **vectorised** first. The course board shows a table of word weights per comment with a label of 1 or 0.

**TF-IDF** (term frequency – inverse document frequency): a word scores high when it is frequent in this text and rare in the others. **Logistic regression** is a **binary classification** algorithm; it turns a weighted sum into a probability with the **sigmoid** function, which the board writes as `p(supportive | toxic) = sigmoid(wx + wx …)`.

```python
import math

for z in (-2, 0, 2):
    print(z, round(1 / (1 + math.exp(-z)), 2))
```

```text
-2 0.12
0 0.5
2 0.88
```

```python
from sklearn.feature_extraction.text import TfidfVectorizer

vectorizer = TfidfVectorizer()
matrix = vectorizer.fit_transform(["you are amazing", "this is trash"])
print(vectorizer.get_feature_names_out())
print(matrix.toarray().round(2))
```

```text
['amazing' 'are' 'is' 'this' 'trash' 'you']
[[0.58 0.58 0.   0.   0.   0.58]
 [0.   0.   0.58 0.58 0.58 0.  ]]
```

**Course code:** [`challenges/05_data_science/day_06.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/05_data_science/day_06.py)

### Output

```text
Model tained. Accuracy: 100.0%
```

**Explanation.** A `Pipeline` chains vectorising and classifying, so the same steps are applied at training and prediction time. `train_test_split` keeps 20% for testing.

**⚠️ The accuracy is misleading (data leakage).** The same sentences appear in both the training and the test part, so the model is tested on what it memorised:

```python
from sklearn.model_selection import train_test_split

unique = [f"comment {i}" for i in range(20)]
rows = unique * 5
train, test = train_test_split(rows, test_size=0.2, random_state=42)
print(len(test), sum(text in set(train) for text in test))
```

```text
20 20
```

**Fix:** remove duplicates **before** splitting (`df.drop_duplicates(subset="comment")`), use many more real examples, and report precision and recall as well as accuracy. Also note that the vectoriser inside the pipeline learns only from the training part, which is correct.

### A word the model has never seen gets no weight

```python
from sklearn.feature_extraction.text import TfidfVectorizer

vectorizer = TfidfVectorizer().fit(["you are amazing", "this is trash"])
print(vectorizer.transform(["rubbish nonsense"]).nnz)
```

```text
0
```

## 19.8 The classifier as an app (`day_07.py`)

**Course code:** [`challenges/05_data_science/day_07.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/05_data_science/day_07.py)

**Explanation.** `@st.cache_resource` trains the model once and reuses it. `model.predict([user_input])` takes a **list** of texts and returns a list of labels.

### Issues

- A comment made only of unknown words still gets a confident-looking answer. Use `predict_proba` and say "not sure" near 0.5.
- Automatic moderation makes mistakes; keep a person in the loop for actions against users.

## 19.9 Creating the book data (`day_08.py`)

**Course code:** [`challenges/05_data_science/day_08.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/05_data_science/day_08.py)

### Output

```text
✅ Book dataset created
```

**Explanation.** A list of dictionaries becomes a `DataFrame` of ten books with `title`, `author`, `genre` and `description`, saved to `books.csv`.

## 19.10 Recommending books (`day_09.py`)

**Concept.** Each description becomes a TF-IDF vector. **Cosine similarity** measures the angle between two vectors: the board notes `1 = same, 0 = unrelated`.

### The board's steps

1. Load the data.
2. Convert descriptions to vectors with TF-IDF, removing English stop words such as "the", "a", "in".
3. Compute the similarity between books, for example a row `[0.21, 1.0, 0.05, 0.78, 0.08]`.
4. Map each title to its index.
5. Recommendation function: find the index; make `(book_index, score)` tuples; sort by score, highest first; skip the first (the book itself); take the indices; return titles and authors.

The numbers on the board are an illustration (for example it gives "Dark Code" index 1 and lists an author "Max Stone"; in `books.csv` "Dark Code" is row 9 and "Quantum Heist" is by Leo Hunt).

### The steps in pure Python

```python
scores = [0.21, 1.0, 0.05, 0.78, 0.08]
ranked = sorted(enumerate(scores), key=lambda pair: pair[1], reverse=True)
print(ranked)
print([index for index, _ in ranked[1:]])
```

```text
[(1, 1.0), (3, 0.78), (0, 0.21), (4, 0.08), (2, 0.05)]
[3, 0, 4, 2]
```

This script only defines the function, so running it prints nothing.

**Course code:** [`challenges/05_data_science/day_09.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/05_data_science/day_09.py)

**⚠️ What it really returns.** For "Dark Code" only one other book shares any meaningful word. The other four of the five "recommendations" have a similarity of 0 and are simply the first rows of the table: The Silent Forest (0.09), then Spacebound, Love in Paris, Quantum Heist and Mystic Academy (all 0.0).

**Corrected version:** remove the book by index, not by position, and drop zero scores.

```python
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

books = {
    "Spacebound": "An astronaut on a space mission finds an alien presence",
    "Star Drift": "A space crew loses contact during a mission",
    "Love in Paris": "A love story between a baker and a traveler",
}
titles = list(books)
similarity = cosine_similarity(TfidfVectorizer(stop_words="english").fit_transform(books.values()))

def recommend(title, limit=5):
    index = titles.index(title)
    scored = [(titles[i], round(float(s), 2)) for i, s in enumerate(similarity[index]) if i != index and s > 0]
    return sorted(scored, key=lambda pair: pair[1], reverse=True)[:limit]

print([name for name, _ in recommend("Spacebound")])
print(recommend("Love in Paris"))
```

```text
['Star Drift']
[]
```

**Also:** TF-IDF compares words, not meaning, and the board's idea of using `genre` and `author` too is not in the code. Join those columns into the text to use them.

## 19.11 The recommender as an app (`day_10.py`)

**Course code:** [`challenges/05_data_science/day_10.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/05_data_science/day_10.py)

**Explanation.** It adds what day 9 lacked: titles are stripped and lower-cased, missing descriptions are filled, an unknown title returns a message, and Streamlit shows the table.

### Issues

- ⚠️ `idx = indices[title]` after the duplicate check **overwrites** it, so a duplicated title breaks again. Delete that line.
- The function returns either a string or a table. Returning an empty table, or raising an error, is easier to use.
- The same zero-similarity problem as day 9.
- The vectoriser runs on every interaction; cache it.

## 19.12 Modern tools and alternatives

| Need | Established | Newer or heavier |
|---|---|---|
| Tables | pandas | Polars, DuckDB |
| Classic machine learning | scikit-learn | XGBoost, LightGBM |
| Text similarity | TF-IDF | embeddings, for example `sentence-transformers` 6.3 |
| Text classification | TF-IDF + logistic regression | a pretrained transformer or an LLM |
| Notebooks | Jupyter (JupyterLab 4.7) | marimo 0.26 (plain `.py` files) |
| Demo apps | Streamlit 1.69 | Gradio |

**pandas 3** changed some defaults (copy-on-write and a dedicated string type); read its migration notes before upgrading old code. Start with the simple methods here: they are fast, cheap and explainable, and they give a baseline that a bigger model must beat. Versions are the latest on the research date.

## 19.13 Real-world industry implementation

### A. Basic: cosine similarity by hand

```python
import math

def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    size = math.hypot(*a) * math.hypot(*b)
    return dot / size if size else 0.0

print(round(cosine([1, 1, 0], [1, 1, 0]), 2), cosine([1, 0], [0, 1]), cosine([0, 0], [1, 1]))
```

```text
1.0 0.0 0.0
```

### B. Practical: save a trained model and load it again

```python
import joblib
from sklearn.linear_model import LinearRegression

model = LinearRegression().fit([[1], [2], [3]], [10, 20, 30])
joblib.dump(model, "model.joblib")
print(joblib.load("model.joblib").predict([[5]]).round(1))
```

```text
[50.]
```

⚠️ Loading a `joblib` or pickle file can run any code in it. Load only files you created, and use the same scikit-learn version.

### C. Production style: train and predict in a tested module

```python
# file: classifier/src/classifier/__init__.py
```

```python
# file: classifier/src/classifier/model.py
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

def clean(texts, labels):
    """Drop empty and repeated comments before any split."""
    unique = {}
    for text, label in zip(texts, labels):
        key = " ".join(text.lower().split())
        if key:
            unique.setdefault(key, label)
    return list(unique), list(unique.values())

def train(texts, labels):
    return make_pipeline(TfidfVectorizer(), LogisticRegression()).fit(*clean(texts, labels))

def classify(model, text, threshold=0.6):
    probabilities = model.predict_proba([text])[0]
    best = probabilities.argmax()
    return str(model.classes_[best]) if probabilities[best] >= threshold else "unsure"
```

```python
# file: classifier/tests/test_model.py
from classifier.model import classify, clean, train

def test_duplicates_removed():
    assert clean(["Great work", "great  work", " "], ["support"] * 3) == (["great work"], ["support"])

def test_unknown_words_are_unsure():
    model = train(["you are amazing", "this is trash"], ["support", "toxic"])
    assert classify(model, "qwerty zxcvb") == "unsure"
```

**Behind an API** (illustrative, not run): load the model once at start-up, not per request.

```python
from contextlib import asynccontextmanager

import joblib
from fastapi import FastAPI
from pydantic import BaseModel, Field

from classifier.model import classify

class Comment(BaseModel):
    text: str = Field(min_length=1, max_length=2000)

@asynccontextmanager
async def lifespan(app):
    app.state.model = joblib.load("model.joblib")
    yield

app = FastAPI(lifespan=lifespan)

@app.post("/classify")
def classify_comment(comment: Comment):
    return {"label": classify(app.state.model, comment.text)}
```

### D. Why it is written this way

| Choice | Reason |
|---|---|
| Clean before splitting | Avoids leakage |
| Pipeline | Same processing in training and serving |
| "unsure" answer | A wrong confident label is worse than none |
| Model loaded once | Loading per request is slow |

**In GenAI/RAG work** the recommender is the retrieval step in small form: turn texts into vectors, compare with cosine similarity, return the top results. RAG replaces TF-IDF with embeddings and a vector database.

**Real project to study:** [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn), whose `examples` folder has text classification examples.

## 19.14 Practice questions with solutions

**Practice question 19.1:** Find the average salary per experience band (junior under 3 years).

### Solution

```python
import pandas as pd

df = pd.DataFrame({"years": [1, 2, 5, 8], "salary": [36000, 42000, 60000, 78000]})
df["band"] = df["years"].lt(3).map({True: "junior", False: "senior"})
print(df.groupby("band")["salary"].mean().to_dict())
```

```text
{'junior': 39000.0, 'senior': 69000.0}
```

**Practice question 19.2:** Compute accuracy, precision and recall for the class "toxic" by hand.

### Solution

```python
truth = ["toxic", "toxic", "support", "support", "support"]
guess = ["toxic", "support", "toxic", "support", "support"]
tp = sum(t == g == "toxic" for t, g in zip(truth, guess))
print(sum(t == g for t, g in zip(truth, guess)) / len(truth))
print(tp / guess.count("toxic"), tp / truth.count("toxic"))
```

```text
0.6
0.5 0.5
```

**Practice question 19.3:** Return the indices of the two highest scores.

### Solution

```python
import numpy as np

scores = np.array([0.1, 0.9, 0.4, 0.7])
print(np.argsort(scores)[::-1][:2].tolist())
```

```text
[1, 3]
```

## 19.15 Interview preparation and FAQs

### Beginner

**Interview question 19.1:** What is the difference between regression and classification?

### Answer

Regression predicts a number; classification predicts a class.

**Interview question 19.2:** Why split data into training and test sets?

### Answer

To measure how the model does on data it has not seen.

**Follow-up question:** What does `random_state` do?

**Follow-up answer:** It makes the split the same on every run.

### Intermediate

**Interview question 19.3:** What is TF-IDF?

### Answer

A weight that is high for words frequent in one document and rare across documents.

**Follow-up question:** What happens to a word not seen in training?

**Follow-up answer:** It is ignored.

**Interview question 19.4:** Why use a scikit-learn `Pipeline`?

### Answer

It applies the same steps in training and prediction and prevents the preprocessing from learning from test data.

### Advanced

**Interview question 19.5:** What is data leakage? Give an example.

### Answer

Information from the test data reaching training, which makes scores look too good; duplicated rows on both sides of a split are one example.

**Follow-up question:** Can you name another example?

**Follow-up answer:** Fitting a scaler or vectoriser on the whole data set before splitting.

**Interview question 19.6:** When is accuracy a poor measure?

### Answer

With unbalanced classes: always answering the common class scores high and finds nothing. Use precision, recall and F1.

### Scenario-based

**Interview question 19.7:** A model is 99% accurate in the notebook and poor in production. What do you check?

### Answer

Leakage, whether real data differs from training data, whether preprocessing is identical, and library versions.

**Interview question 19.8:** A recommender must handle a brand new book with no ratings. What works?

### Answer

Content-based similarity on its description, genre and author, as here.

### Tricky

**Interview question 19.9:** What does the following code print, and why?

```python
import pandas as pd

df = pd.DataFrame({"a": [1, 2]})
print(type(df["a"]).__name__, type(df[["a"]]).__name__, df[["a"]].shape)
```

### Answer

It prints the line below. One pair of brackets selects a column as a `Series`; a list of names inside brackets returns a `DataFrame`.

```text
Series DataFrame (2, 1)
```

**FAQ 19.1:** Is logistic regression a regression method?

**Answer:** It is used for classification; the name comes from the model it fits.

**FAQ 19.2:** Do I need a GPU for these examples?

**Answer:** No. They run in seconds on an ordinary computer.

## 19.16 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| `X` given as 1-D | Use double brackets or `reshape(-1, 1)` |
| Duplicates across the split | Drop them first |
| Judging on training data | Keep a test set |
| Recommending zero-similarity items | Filter by a minimum score |
| Loading unknown pickle files | Only load your own |

**Revision:** prepare data, split, fit, evaluate, then serve.

## References

- [scikit-learn user guide](https://scikit-learn.org/stable/user_guide.html), including [common pitfalls and data leakage](https://scikit-learn.org/stable/common_pitfalls.html)
- [pandas documentation](https://pandas.pydata.org/docs/)
- [NumPy documentation](https://numpy.org/doc/stable/)
- [Streamlit documentation](https://docs.streamlit.io/)
- [Project Jupyter](https://docs.jupyter.org/)

These links were not re-opened for this chapter; library versions come from the package index on the research date.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
