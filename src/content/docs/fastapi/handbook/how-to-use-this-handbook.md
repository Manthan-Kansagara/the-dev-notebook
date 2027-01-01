---
title: "How to use this handbook"
description: "How to use this handbook: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"How to use this handbook | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"How to use this handbook","order":1}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

The handbook has 7 parts and 22 chapters. Chapters are meant to be read in order: each one uses what the earlier ones explain.

## How the chapters are organised

Every section has a number of the form chapter.section, so 5.3 is section 3 of chapter 5; subsections add a third number. Most chapters follow this pattern, and a few merge or omit a section:

| Section | What it gives you |
|---|---|
| Learning objectives | What you should be able to do afterwards |
| Concepts | Definitions, the problem solved and how it works |
| Syntax and basic examples | The smallest working forms |
| Repository code walkthrough | The course repository: what it does and what is wrong |
| Practical implementation | Larger examples with tests and their real output |
| Internal working | What happens underneath |
| Common mistakes, tools, real-world engineering | Practice outside the course |
| Interview questions and FAQs | Questions with answers |
| Practice exercises and solutions | Try first, then check |
| Summary, verification report, references | What was checked and where to read more |

## How questions are labelled

| Label | Meaning |
|---|---|
| Interview question 5.I2 | Question 2 an interviewer could ask on chapter 5 |
| Follow-up question to 5.I2 | What the interviewer might ask next |
| FAQ 5.F1 | A common question from a learner |
| Practice question 5.P3 | An exercise; its solution carries the same number |

## How to read the code and outputs

A block labelled "Real output" was produced by running that code on Windows 11 with Python 3.11.9 (containers use their own Python), on 24 December 2026 unless the chapter says otherwise. Long responses end with "...". Timings differ between machines. A line beginning "Not run" marks an example that was not executed. Outputs written inside the chapter text, such as sample HTTP exchanges, were recorded while the chapter was written. Solutions are not run unless they say so. Chapters 21 and 22 use a simulated model API, so no real model was called.

The security findings about the course repository are for learning and for fixing your own copy. Do not use them against systems you do not own.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
