---
title: "Why a reviewer, a new colleague and Claude read the same sentence differently"
slug: why-readers-read-the-same-sentence-differently
source: articles@f1275500690f6960b8be5ef32fe41e581521d542
variant: site
language: en
published: 2026-12-25
generated_by: kogaki@c8a7e15
---

## Why the same sentence is read differently

A team writes down the agreements it works by. Some go into a coding standard or a wiki, some stay in the Issue where the matter was discussed, and some are kept in `CLAUDE.md` for Claude Code to read. Whoever writes such a sentence knows exactly what it means.

So why do a reviewer, a new colleague and Claude each read the same sentence differently?

## An example from a school

To see how this happens, take a deliberately extreme case. Suppose a school has one sentence written down: "The teacher grades the work." It is five plain words that nobody at the school would think to question.

Read as a description, the sentence says what a teacher does: grading is part of the job, alongside teaching the lesson and setting the homework, so someone who wanted to know what a teacher is would learn something from it. A parent disputing a mark hears the same words as saying whose grade counts, so that when a pupil's own estimate differs from the teacher's, the teacher's stands. Someone else again takes the sentence as forbidding anyone but the teacher to grade, and on that reading a classroom assistant who puts a mark on a paper has done something the school does not allow.

All three readers have the same five words in front of them, and the words can bear each of the three readings. The sentence is short and clear, yet it does not say which of them the school meant.

Now a pupil reads the sentence as a prohibition. The evening before an exam, a friend finishes a practice test and asks to have it marked, and the pupil refuses because the school has written down that the teacher grades the work. The friend goes into the exam without knowing which answers were wrong, although the author never meant to stop pupils from checking each other's answers.

The pupil read every word carefully and obeyed the sentence in good faith, yet nothing in those words shows that this was a mistake.

## The three kinds of norm

Each of the three readings therefore takes the school's sentence for a norm (a statement of what holds in every case of a kind), and each takes it for a norm of a different kind. There are three such kinds: the definition, the responsibility and the constraint.

A definition says what a word refers to, so the reader who finds one in the school's sentence learns what a teacher is: the person who grades the work. Who decides or answers for something is the matter of a responsibility, and the second reader accordingly learns whose grade counts. The third kind, the constraint, says what must, must not or may be done, which is how the same words come to forbid anyone but the teacher to grade.

A software project writes its norms down in the same way as the school. They sit in `CLAUDE.md`, the file Claude Code reads at the start of every session, in the memory Claude keeps for itself, and in the Issues where a discussion was recorded, and some of them were written by a person and some by the model. Such records hold lines like these: "A draft order is an order that has not been paid." "Only the payments module issues refunds." "Card numbers are never written to the logs."

The first is a definition because it says what the words "draft order" refer to, whereas the second names who issues refunds and is therefore a responsibility, and the third is a constraint, since it states what must never be done. To a reader, however, they are three lines of one kind, because each stands as a plain sentence and none of them says which kind of norm it is.

## What goes wrong when the kinds are not told apart

The first error is a prohibition that stands in for a definition. Suppose, for example, that a `CLAUDE.md` holds the line "Do not put business logic in a controller", and no line anywhere in the file says what business logic is. The term is known only by the place it is barred from, so nothing positively belongs to it. With no content to test a piece of code against, Claude can only judge by how closely the code resembles the forbidden thing. Even a controller that only checks the format of a date draws an objection, because a condition applied to incoming data looks like what the line forbids.

My own project is a plain case of this error. One of its concepts had no line saying what it was and was carried only by what was forbidden around it, so Claude made the same unwanted correction more than ten times. An instruction to stop and a saved note for later sessions did not end the correction, because each of them was one more prohibition. Every addition of that kind widened what the word was barred from and left what it referred to as empty as before, so Claude went on judging by resemblance.

The second error is a prohibition written inside a definition. A line such as "A migration is a script under `db/migrations` that changes the schema and is never edited after it has run" reads as a description of what a migration is, because it has the form of a definition from its first word to its last. The prohibition in its last clause is fixed to the word: if the team later decides that a migration may be edited before it is released, the prohibition cannot be lifted without rewriting what a migration is. For this reason a prohibition written inside a definition is harder to find than one on its own line and harder to change.

The third error is a responsibility written as prohibitions. Suppose the file says "The admin page does not issue refunds" and, a few lines further down, "The support script does not issue refunds", and never says that only the payments module does. A nightly job that issues refunds is neither the admin page nor the support script, so it breaks no line in the file, and Claude finds nothing there to refuse when asked to write it. A prohibition covers only the overreach someone already imagined, whereas a responsibility covers every actor other than the one it names.

## A norm is used according to its kind

Earlier, three errors were described: a prohibition standing in for a definition, a prohibition written inside a definition, and a responsibility written as prohibitions. What matters here is that every sentence involved was clear to its author and said something the project really wanted. Even so, Claude objected to a controller that only checked the format of a date, a reader collecting prohibitions passed over the line about migrations, and a nightly job issued refunds without breaking a single line.

All three errors have one cause, which is that the kind of the norm was left ambiguous. A constraint was the only record of what business logic is, so it was made to do a definition's work. In the migration line a constraint sat inside a definition and was read as description, and the refund lines scattered one responsibility across constraints that each covered a single module.

Kind matters because a norm is used according to its kind. A definition is used to recognise a thing, a responsibility to know whose act it is, and a constraint to refuse an act. Each use puts a different question to the case at hand: what is this, whose is it, may it be done.

A sentence, however, does not always show its kind on its face. What, then, decides how such a sentence is used? The reader's expectation does, because a norm recorded without its kind is read as whichever kind the reader expected, and is then used for the wrong one of the three.

That expectation is what separates a reviewer, a new colleague and Claude when they meet the same sentence: the sentence does not say which kind of norm it is, so each reader supplies a kind of their own. When a norm is recorded with its kind, that choice is no longer the reader's, because a definition is written as what a word refers to, a responsibility as who decides, and a constraint as what must or must not be done.

*The prose of this article was written by Claude from statements I wrote and reviewed.*
