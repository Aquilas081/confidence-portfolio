/**
 * posts.ts
 * ---------------------------------------------------------------------------
 * Article library. Bodies are Markdown (GFM supported).
 *
 * HOW TO UPDATE
 * -------------
 * Add an object to `posts`. `slug` becomes /blog/<slug>. Set `featured: true`
 * on at most one post for the large card. Posts are sorted by `date`
 * (ISO format) automatically.
 *
 * To move to a CMS later, replace the exported helpers at the bottom of this
 * file with Supabase queries — the page components only depend on their shape.
 * ---------------------------------------------------------------------------
 */

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO yyyy-mm-dd
  readingTime: string;
  categories: string[];
  tags: string[];
  featured?: boolean;
  /** Content is intentionally evergreen thinking, not fabricated research. */
  body: string;
};

export const postCategories = [
  "Artificial Intelligence",
  "Machine Learning",
  "Data Science",
  "Technology Trends",
  "Legal Technology",
  "Corporate Law",
  "Property Law",
  "Digital Transformation",
];

export const posts: Post[] = [
  {
    slug: "why-lawyers-should-read-data-not-just-cases",
    title: "Why lawyers should learn to read data, not just cases",
    excerpt:
      "Legal training teaches you to test evidence. Data is evidence at scale — and most of us never learned to interrogate it.",
    date: "2025-11-18",
    readingTime: "6 min read",
    categories: ["Legal Technology", "Data Science"],
    tags: ["legaltech", "data literacy", "evidence"],
    featured: true,
    body: `The first thing law school teaches you is that a fact is not the same thing as a claim. You learn to ask where a document came from, who had custody of it, whether it has been altered, and what it fails to say. Evidence is not accepted because it is vivid; it is accepted because it survives examination.

Most of us then spend our careers applying that discipline to words, and almost none of it to numbers.

## The gap nobody names

A lawyer asked to advise on a commercial dispute will read a contract closely. Hand that same lawyer a spreadsheet with twenty thousand rows of transaction data, and the instinct is to trust it. The rows look uniform. The totals are computed. It feels like a record rather than an argument.

But a dataset is an argument. It was collected by someone, for a purpose, under constraints. Rows were dropped. A column was renamed. A blank field was filled with a zero because the tool demanded a number. Each of those decisions is a person's judgement, and each of them changes what the data can prove.

In my own practice I have seen how much weight gets placed on a report nobody traced back to its source. That is a familiar legal problem — hearsay with a nice chart on top.

## Three habits that transfer directly

**Provenance before conclusion.** In law, you establish the chain of custody before you argue the contents. In data, the equivalent is knowing who generated a record, when, from what system, and whether anything downstream transformed it. If you cannot reconstruct that chain, you cannot rely on the number.

**Distinguish absence from zero.** A missing value is not a zero, and a zero is not a missing value. Most spreadsheets blur the two, and most summaries quietly inherit the error. Legal drafting learned this centuries ago: *expressio unius* — the expression of one thing implies the exclusion of another. A blank field means something specific.

**Write down your assumptions.** A legal opinion that hides its premises is a weak opinion. An analysis that hides its assumptions is not analysis at all; it is an assertion with formatting. The most valuable line in any report is often the one listing what it did not cover.

## What changes when you can read both

Fluency in data does not turn a lawyer into a statistician, and it should not. What it does is widen the range of questions you can ask. Instead of accepting a damages schedule, you can ask which period it covers and whether the boundary was chosen before or after the loss was known. Instead of trusting a compliance report, you can ask whether "not found" means "not present" or "not searched".

That is the same instinct that makes a good cross-examination, applied to a different kind of witness.

## Where I am with this

I am not writing as an expert data scientist. I am a practising lawyer deliberately building technical literacy — Python, analysis, visualisation — because I keep meeting questions that legal reasoning alone cannot answer well. The learning has been less about tools than about humility: numbers feel objective, and feeling objective is exactly when they need the most scrutiny.

Lawyers are trained to distrust comfortable conclusions. Data deserves the same treatment, and the profession will be better for it.`,
  },
  {
    slug: "prompt-engineering-is-specification-writing",
    title: "Prompt engineering is specification writing",
    excerpt:
      "The hardest part of working with a language model is not phrasing. It is stating, precisely, what a correct output would look like.",
    date: "2025-10-06",
    readingTime: "7 min read",
    categories: ["Artificial Intelligence", "Technology Trends"],
    tags: ["prompt engineering", "LLM", "evaluation"],
    body: `Anyone who has drafted a contract knows the feeling of writing a clause that seems clear until someone finds the second reading. Ambiguity is not a stylistic problem. It is a defect that becomes visible only when someone acts on it.

Working with language models reproduces that feeling weekly.

## The prompt is not the work

It is tempting to treat prompting as a phrasing exercise — find the magic words and the model behaves. In practice, output quality tracks the quality of the specification behind the prompt: what the task is, what counts as done, what must not happen, and how you will check.

A useful prompt, read cold by a competent colleague, should let them produce the answer by hand. If it does not, the model is not being asked to do anything in particular — it is being asked to guess.

## Four things a prompt needs

1. **Role and scope.** Not a costume ("you are a senior associate") but a boundary. What domain of knowledge is in play, and what is explicitly outside it?
2. **Constraints.** Length, format, citation requirement, tone, what to do when information is missing. Silence on a constraint is a decision to accept whatever the model invents.
3. **A defined output shape.** If the result must slot into a system, specify the structure. Free-form prose that has to be parsed later is a specification failing.
4. **A failure behaviour.** Models default to confident completion. A good prompt tells the model what to do instead: say the source is not present, mark uncertainty, refuse the inference.

## What I learned building document workflows

When I started designing prompts for document review, the failures were never dramatic. They were quiet: a summary that merged two clauses, a comparison that silently assumed identical numbering, an answer that was correct in substance but attributed to the wrong paragraph.

Each of those is a testable defect. So the workflow became: write the prompt, write the evaluation case that should catch its failure mode, then keep both. Prompt and test grow together, exactly as a clause and its interpretation note would.

This is why I think of prompt engineering as a specification discipline rather than a prompting trick. The artefact that matters is not the prompt. It is the shared understanding of what correct looks like — which is also the only thing that makes an AI feature maintainable by someone who did not write it.

## The lawyer's advantage, and the lawyer's risk

Lawyers are unusually well prepared for this work: we are trained to write instructions that survive adversarial reading, to define terms, and to notice when a document assumes something it never states.

The risk is the opposite habit — trusting a fluent output because it is well formatted. A confident paragraph is not authority. In legal work the model is a drafting assistant whose every sentence must survive a citation check, and any workflow that blurs that line is not ready for a client.

Specify carefully, test adversarially, and keep a human accountable. That sequence is old news in law. It is still underused in AI.`,
  },
  {
    slug: "what-contract-review-taught-me-about-data-validation",
    title: "What contract review taught me about data validation",
    excerpt:
      "Both disciplines answer the same question: is this document allowed to pass, and if not, why exactly not?",
    date: "2025-09-12",
    readingTime: "5 min read",
    categories: ["Data Science", "Digital Transformation"],
    tags: ["data validation", "schema", "contracts"],
    body: `A contract review is a validation pass. You check that required elements are present, that values sit within permissible ranges, that references resolve, and that nothing prohibited has crept in. Fail one of those checks and the document does not proceed — but a good reviewer does not merely reject. They say which clause, on which page, fails and why.

Building a JSON validation endpoint taught me how much of that discipline transfers.

## "Invalid" is not a useful error

The first version of my validation logic returned a boolean. Valid or invalid. That felt correct and was almost useless. When a payload failed, the caller had no idea which field caused it, whether there were three problems or thirty, or what a fix would look like.

Real legal documents never work that way. An objection is specific: this clause, this defect, this consequence. Precision is what makes the rejection actionable.

So validation errors became objects: a path, a message, the offending value, and the rule that was broken. A payload can fail for many reasons and a caller should receive all of them at once rather than discovering them one round trip at a time.

## Order matters more than people expect

A contract has a reading order. Definitions come before obligations; recitals establish context. Validate out of order and you generate nonsense — complaining that a party is unnamed before you have established that the parties clause itself is missing.

Data validation behaves the same way. Structural checks (is this the right shape?) must precede semantic ones (do these values make sense together?). Get the order wrong and you emit cascading errors that obscure the real one, which is worse than silence because it looks thorough.

## References are where both systems break

In property documentation, the recurring defect is a reference that no longer resolves: a schedule renumbered, a party renamed, a cross-reference pointing at a clause that was deleted in the last draft. It is rarely caught by reading; it is caught by tracing.

In JSON, the same failure appears as a foreign key that points nowhere, a schema that references a definition that was removed, an ID that changed type. Both systems are held together by links, and links break quietly.

The practical lesson is to validate relationships explicitly rather than assuming a document that parses is a document that holds together.

## What this means for tooling

I no longer think of validation as a gate at the end of a pipeline. It is a specification of what acceptable input means, written down where both humans and machines can read it. A JSON Schema is a contract in the legal sense: it defines the terms under which something may proceed, and it is only as good as the precision of its language.

That is the part of engineering I find most familiar, and the part I most want to get right.`,
  },
  {
    slug: "a-measured-view-of-ai-in-legal-practice",
    title: "A measured view of AI in Nigerian legal practice",
    excerpt:
      "Not a prophecy about replacement. A practical look at where language models help, where they fail, and what governance should look like first.",
    date: "2025-08-02",
    readingTime: "8 min read",
    categories: ["Legal Technology", "Artificial Intelligence"],
    tags: ["legal practice", "Nigeria", "governance"],
    body: `Every few months a new tool arrives with a claim that it will change legal practice entirely. Some of them will. Most will change a task. The distinction matters, because the way we adopt technology depends on which claim we believe.

What follows is not a prediction about the profession. It is a description of where I see genuine leverage, where I see risk, and what a sensible order of adoption might look like in a Nigerian practice context.

## Where the leverage is real

**First-draft retrieval.** Locating the relevant statute, case or clause across a large document set is slow and mechanical. A retrieval system that returns candidates with sources is directly useful, because the lawyer still does the assessing.

**Repetitive drafting.** Standard letters, routine applications, template agreements with variable inputs — these consume hours that could go to judgement. Assembly from approved text is low-risk when a human signs off.

**Summarisation for triage.** Deciding which of two hundred documents need close reading this week is a classification problem before it is a legal one.

**Translation of jargon.** Explaining a clause to a client in plain language is a writing task models do reasonably, subject to review.

## Where it fails, and does it quietly

**Authority.** A model can produce a plausible citation to a case that does not exist. This is not a rare edge case; it is a structural property of how the output is generated. Any workflow that does not treat every citation as unverified is unsafe.

**Jurisdictional specificity.** Nigerian statute and case law are thinly represented in training data compared to United States and English material. An answer that is confidently correct for England may be wrong for Nigeria, and the model will not flag the difference.

**Silent normalisation.** Models fill gaps. Give one a document with a missing schedule and it may infer one. In legal work, an inferred fact is a fabricated one.

**Confidentiality.** Client material sent to a third-party API is a data protection question before it is a technical one, and it deserves a written position rather than a habit.

## A sensible order of adoption

1. **Policy first.** Decide what client data may leave the firm's control, who approves tools, and how AI-assisted work is disclosed. This costs a meeting, not a budget.
2. **Non-client work next.** Internal research, training material, first-pass outlines. Low-stakes, high-learning.
3. **Supervised drafting.** Templates and checklists with mandatory human review and an audit trail of what the model produced.
4. **Only then, client-facing assistance** — and only with verification steps that are documented rather than assumed.

The order matters because trust is easier to lose than to build. A single fabricated citation in a filed document sets adoption back years.

## The governance angle is the opportunity

Legal systems in Africa are not only consumers of this technology; they will be asked to regulate it. Data protection regimes, professional conduct rules, liability for automated advice and evidentiary questions about machine-generated material all need lawyers who understand both the law and the mechanism.

That is the gap I am working toward. Not to build the model, and not only to draft the policy, but to hold both in view — to ask what a system actually does, what it cannot do, and who is accountable when it is wrong.

The technology will keep arriving. The profession's job is to make sure it arrives with terms and conditions attached.`,
  },
  {
    slug: "notes-from-building-my-first-fastapi-service",
    title: "Notes from building my first FastAPI service",
    excerpt:
      "Five things I had to unlearn coming from legal drafting — and the one habit that transferred perfectly.",
    date: "2025-07-15",
    readingTime: "5 min read",
    categories: ["Technology Trends", "Digital Transformation"],
    tags: ["FastAPI", "Python", "learning"],
    body: `My first FastAPI service did very little: it accepted two JSON documents and reported what differed. Building it taught me more than the previous six months of tutorials, mostly by breaking assumptions I did not know I held.

## 1. A working endpoint is not a finished feature

In law, a draft is not a deliverable until it is checked, signed and filed. Code has the same gap between "it runs" and "it is done", and the gap is wider than it looks from outside. Errors need contracts. Inputs need rejection. Documentation needs to be true.

## 2. Types are the definitions section

I resisted type annotations at first — they looked like ceremony. Then I realised they do the job that a definitions clause does: they make implicit assumptions explicit and catch contradictions at the point they are introduced rather than at the point they cause damage. Typed request models turned my vague intentions into something the framework could police.

## 3. The happy path is the least interesting path

Every tutorial shows the request that succeeds. Almost all real work is about what happens when a payload is malformed, a key is missing, or two values cannot be compared. Writing failure behaviour first made the success case simpler, not harder.

## 4. Documentation is part of the interface

FastAPI generating OpenAPI docs felt like magic until I understood it as an argument: the specification and the implementation are the same artefact, so they cannot drift. That is an improvement on most legal drafting tools I have used.

## 5. Nothing is real until it is tested

The habit that transferred perfectly: adversarial reading. Write the test that should break your code, the way you would write the cross-examination that should break a witness. Nested arrays, nulls, a key that changes type from string to integer — each one a question you should have anticipated.

## What I would tell another lawyer starting

Pick a small tool that solves a problem you personally have. Do not start with a platform. Build the ugly version, break it deliberately, write down what you learned, and keep the notes in public. The point of the first project is not the project. It is finding out which of your instincts are good and which were borrowed.`,
  },
];

export const sortedPosts = [...posts].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);

export const featuredPost = sortedPosts.find((post) => post.featured) ?? sortedPosts[0];

export const getPost = (slug: string) => posts.find((post) => post.slug === slug);

export const getAdjacentPosts = (slug: string) => {
  const index = sortedPosts.findIndex((post) => post.slug === slug);
  return {
    newer: index > 0 ? sortedPosts[index - 1] : null,
    older: index >= 0 && index < sortedPosts.length - 1 ? sortedPosts[index + 1] : null,
  };
};

export const formatPostDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
