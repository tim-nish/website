---
title: "What experience taught you is a reason for Claude Code to weigh, and CLAUDE.md turns it into an instruction"
slug: a-lesson-is-a-reason-to-weigh
source: articles@8dcfb88aebb8a66226ba2a62420fae372ce19401
variant: site
language: en
published: 2026-12-18
generated_by: kogaki@29805fa
---

## A note that did not object

Suppose you serve a soufflé at a dinner party, a dish you have never made before, and it collapses in front of your guests. At a later party you try again, still without having practised, and it collapses a second time. That night you open your recipe book and write a note: "Never serve soufflé to guests. It collapsed twice."

When the next dinner party comes, you read the note before settling the menu, and because it rules out soufflé you choose paella, which you have never made either. The note was written so that those two evenings would not happen again, yet it lets this choice pass without a word. Why does nothing in the note object?

The note holds two things: a judgment, stop serving soufflé to guests, and the facts behind it, two soufflés that collapsed. Had you planned a third soufflé, it would have worked at once, because you would have read it while settling the menu and crossed the dish off. The paella, however, passes straight through. With its "never" and its two failures given as the reason, the note reads like a lesson, and it is a judgment about one dish.

The menu the note would stop and the menu it lets pass differ in exactly what each of its parts is about. Its judgment names soufflé, and a judgment about soufflé is silent about paella. Its facts, meanwhile, describe two evenings that are already over, and facts about past evenings are silent about a plan for a coming one.

## What the note left out

Between the two collapsed soufflés and the decision to stop serving them stood something you learned: a dish made for the first time fails most easily on the evening it matters. The more an evening matters, the less room it leaves for a first attempt, because a first attempt needs your full attention and a dinner party takes that attention away.

A dish you have never made has timings you can only guess, so you find out how long it really takes while the guests are already seated. Guests also draw you out of the kitchen at the very moments the dish needs watching. Further, a failure on such an evening cannot be repaired, since the evening leaves time for neither a second attempt nor a substitute. For this reason, what you learned is the only part that speaks to the paella, which is one more first attempt planned for an evening with guests, and the note does not hold it.

The same happens in a project built with a coding agent. Suppose, for example, that twice you upgrade the charting library in the week of a release, and both releases ship with broken charts. A new version of a library has never run against the project's own data and screens, so its faults surface only when the release is already in front of users, in a week that leaves little time to trace them. You therefore add a line to `CLAUDE.md`, the file Claude Code reads at the start of every session: "Don't upgrade the charting library. It has broken two releases."

A month later Claude proposes replacing the date library three days before a release, and the line does not object, even though Claude read it when the session began. It stays silent because it names one library and two past releases, while the proposal concerns a different library and a release still to come. What you learned, that a change which has never run in the project fails most easily in the week of a release, is the only part that speaks to the date library, and it is not in the line.

## Why one more line in CLAUDE.md is half a fix

The obvious remedy is to write down what you learned as well as the judgment. Claude Code offers two places for it, and it reads both at the start of every session. `CLAUDE.md` is the file you write yourself, where the line about the charting library already stands. Auto memory holds the notes Claude keeps for itself as it works, so what a session taught can be saved there without your typing it. In either place, what you learned goes in as one more line: "A change that has never run in the project fails most easily in the week of a release." The recipe book takes the same addition, a sentence under the soufflé note saying that a dish made for the first time fails most easily on the evening it matters.

That remedy solves half the problem. The pattern is now written, and Claude reads it at the start of every session, so the proposal to replace the date library three days before a release would meet a line that speaks to it.

The other half lies in how a line in those files is read. Whatever stands in `CLAUDE.md` or in auto memory reaches Claude as an instruction, and an instruction is followed wherever it is read, including the cases where the pattern does not hold. Suppose a security fix for the login library is published in the week of a release. It has never run in the project, so the line tells Claude to hold it back, although shipping without the fix is the greater risk. The recipe book behaves the same way: a green salad you have never made before is ruled out for the dinner party by the sentence under the soufflé note, although there is little in a salad that can collapse.

Moreover, the line no longer says which events it was drawn from. "A change that has never run in the project fails most easily in the week of a release" reads the same whether it rests on two upgrades of one charting library or on twenty changes across the whole project. Because the two broken releases have dropped out of the sentence, nobody reading it, whether Claude today or you a year later, can tell how far to trust it.

## A lesson kept as its own record

The note did not object because what you learned was never written, and once you write it as one more line it becomes an instruction cut off from the facts behind it. What you learned therefore needs a place of its own.

Go back to the recipe book for a moment. Suppose that on the morning after the second soufflé you had written three entries where you wrote one. The first describes the two dinner parties and what happened to the dish at each. The second is the judgment you already know: "Never serve soufflé to guests." Beside it, as a separate entry, you put what those two evenings taught you, that a dish made for the first time fails most easily on the evening it matters, and you mark the entry with the two dinner parties it came from. What happens when you plan the next party and think of paella? The judgment stays silent, because it names only soufflé. The third entry is about any dish you have never made, and paella is one of them, so this time something in the book objects.

A project built with a coding agent can keep the same three entries. The two releases that shipped with broken charts are written down as what happened, and "Don't upgrade the charting library" is written down as the judgment. What you learned becomes a record of its own, linked to those two releases: a change that has never run in the project fails most easily in the week of a release. A month later Claude proposes replacing the date library three days before a release. Although the judgment about the charting library has nothing to say about a date library, the proposal is exactly the kind of change the third record describes.

This third record is what the article calls a "lesson." A lesson is a pattern that recurred, kept as a record of its own beside the judgment and linked to the facts it was drawn from. The judgment settles the one case it names, while the lesson describes what the cases had in common. When a proposal arrives that the judgment never named, the lesson is therefore the record that speaks to it.

A lesson kept as a record of its own therefore behaves differently from a line in `CLAUDE.md` or in auto memory (that is, from an instruction read at the start of every session). The difference shows in three things: what the lesson asks of its reader, how much of its grounds the reader can see, and how long it lasts.

Take what it asks. A line in the files is an instruction to follow, whereas a lesson is a reason to weigh while a proposal is discussed. When Claude proposes replacing the date library three days before a release, the lesson enters that discussion as an argument about timing, and because it is an argument, it can be set against whatever speaks for making the change now.

How much weight the argument deserves is the second thing, and the link answers it. Whoever reads the lesson can follow it back to the two releases that shipped with broken charts, and so sees how far those facts carry: two events, one library, both upgrades made in the week of a release. That is enough to make you wary of an untried change three days before shipping, although a reader who sees how narrow the ground is will hold the lesson more loosely than one drawn from twenty releases.

The last change concerns time. A judgment ends when the thing it was about changes, so "Don't upgrade the charting library" has nothing left to say on the day the project drops that library. The lesson outlives it, since it was about any change that has never run in the project, and it stands until a case is found where the pattern fails.

None of this comes free, however. The line in `CLAUDE.md` took a minute to write and asked for nothing afterwards, whereas a judgment recorded this way leaves three records behind it: the facts, the judgment and the lesson, with links between them. Recall the morning after the second soufflé, when you wrote three entries where one had seemed enough and marked the third with the two dinner parties it came from. In a project the same work falls due every time a judgment is made, so the two broken releases, the ruling on the charting library and the pattern about untried changes must each be written down and tied to one another. A project makes such judgments often.

Writing the records is only half of what is asked, because a lesson helps only if it is found again when a proposal it bears on comes up. The lines of `CLAUDE.md` are read at the start of every session whether or not they matter that day, while a lesson kept as a record of its own stays where it was put until somebody looks for it. When Claude proposes replacing the date library three days before a release, nothing in the proposal mentions charts, so the lesson has to be found by what it describes, a change that has never run in the project. If nobody looks, the third record is as silent as the note was.

Who, then, keeps three linked records for every judgment and finds the right lesson at the moment a proposal arrives?

## Letting Claude Code keep the records

In my own development work, for example, Claude Code does that managing. Once a judgment is made in a session, Claude writes the facts, the judgment and the lesson as separate records and links them, and because those records are its writing and the judgment was mine, I approve or reject what it wrote. The finding is Claude's work as well: if a new proposal comes up, Claude looks for the lessons that bear on it.

Kept this way, lessons are very useful. Even though Claude Code and I come to a proposal knowing different things about the project, the lessons give us a shared basis for evaluating it, because both of us can read the same recorded patterns and the facts they were drawn from. Claude draws on them to suggest a course of action or to challenge one, and since a lesson is a reason to weigh while an instruction is something to follow, I make the decision.

That experience leads to one conclusion: of the three records a judgment leaves, the lesson is the only one that speaks to a proposal nobody has made yet. The facts say what happened and the judgment says what was done about it, so both stay bound to the events they came from, whereas the lesson states a pattern that can recur in a case neither of them names. For example, two releases that shipped with broken charts will still be those two releases a year from now, and the judgment about the charting library will still concern the charting library. A proposal to replace the date library three days before a release, however, is answered by the lesson that a change which has never run in the project fails most easily in the week of a release. The lesson is therefore worth recording as its own record on the day the judgment is made, because a lesson left unwritten that day is, like the one behind the soufflé note, absent when the next proposal arrives.

*The prose of this article was written by Claude from statements I wrote and reviewed.*
