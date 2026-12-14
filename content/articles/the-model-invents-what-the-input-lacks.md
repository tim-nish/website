---
title: "The model invents what the structure requires and the input lacks"
slug: the-model-invents-what-the-input-lacks
source: articles@e4d97b1d15addf93d3906fa81a68e4765c413692
variant: site
language: en
published: 2026-12-15
generated_by: kogaki@3c047aa
---

## What a Model is given and what it must produce

Asking an AI to write something for work sounds like a single act, yet the output rarely arrives in one step. The outputs themselves vary widely: a report for a client, a summary of a long thread, a reply to a customer, a ticket that another team will act on. Whatever form they take, they all contain natural language, and the process that produces them is often divided into multiple stages. One stage may gather the material, another may decide what the output should cover, a third writes the sentences, and a later one checks or reformats the result. Because each stage hands its result to the next, the sentences a reader finally sees have usually passed through several hands, some of them programs and some of them Models.

So what does a Model actually receive at the stage where it is asked to write?

It receives information about the subject of the output. A report to a client might draw on the notes from a meeting and the figures of the last quarter, while a reply to a customer starts from the customer's message and the record of the order. Earlier stages have collected this material and placed it in front of the Model, which is then asked to produce the output. So far this is the ordinary description of the stage.

The side of the request that is too obvious to be mentioned is the word "alone". The Model is asked to produce the output from that information alone, so whatever the output says about its subject is supposed to come from the material it was handed. A person writing the same report can telephone a colleague or open another file when the notes fall short, whereas the Model at this stage has only what the earlier stages passed on. Everything that follows in this article rests on that condition.

What, then, is the Model asked to make out of that information? The answer is an output, and an output has a visible structure. A report to a client is divided into a title, a summary, and sections under headings, perhaps with a table of the quarter's figures. A ticket for another team has a field for the title, a field for the steps that reproduce the problem, and a field for the severity. Even a reply to a customer opens with a greeting, answers the question, and closes with a next step.

This structure is called visible because anyone can point to it on the page. It is usually written down before the output exists, in a template, in the fields of a form, or in the request itself when it says "three sections and a summary", so a reader can check an output against it at a glance. The word "structure" may sound grander than a list of headings and fields deserves, but its weight in what follows is not small, since every part it names is a place where the finished output is expected to say something.

By contrast, an output also has an implicit structure, which differs from the visible one in that nobody has explicitly defined it. This is easy to see by picturing a single sentence of that ticket: "the export fails after an administrator changes a user's role" states who does what to whom, and the word "after" ties one event to another. The same holds between sentences, where a claim that follows from an earlier claim occupies a place the earlier one prepared. Because no list records these places, a program has nothing to check them against, and an implicit structure is necessarily one that the finished sentences carry without ever being written down beside them.

Does the material handed to the Model contain everything these two structures ask for? The question is seldom raised, because the material and the structure arrive in the same request and so seem to belong together.

Consider, however, where each of them comes from. The fields of the ticket were set once, by whoever designed the form, whereas the notes about a particular fault were gathered later by an earlier stage that collected what happened to be available. Since the two were prepared separately, the ticket may require the name of whoever reported the fault while the notes record only the fault itself. The implicit structure is even less protected: the word "after" needs an earlier event, yet no stage was asked to look for one, because no list told it that such an event would be needed.

In other words, nothing guarantees that the information given to the Model covers everything the structure of the output requires.

## The Model fills what is missing

Since nothing guarantees that coverage, a structure will sometimes ask for information the Model was never given, and at that point the Model still has to produce the output.

Imagine a small case. Suppose you ask a Model for a summary of an incident, and the structure of that summary calls for the cause of the incident, while the notes you supplied record only what happened and when. What does the Model do? It could leave the cause out, but the structure has a place for a cause, so the Model writes one.

Here a problem arises. If you compared that cause with your notes, where would you find it? You would find it nowhere, because the notes never held it, and yet it reads as smoothly as the sentences around it, so nothing on the page marks it as different. This is the general pattern: when the information a structure requires is missing, the Model introduces information that was never supplied.

A clerk is handed a form and a folder of papers.

The form must go back with no box left empty, and the clerk is told to fill it in from the papers alone, although nobody has checked that the papers cover every box.

If the structure is the form, the Model is the clerk.

To know where the clerk had to write something the papers never said, you must first know the boxes of the form.

## A visible structure: the schema of a tool

**A tool is a function that a Model calls, and the schema that lists what the tool requires is a visible structure.** The definition is a little abstract, so take a tool that books a meeting room as an example. The Model cannot reserve a room itself, so it calls a function that can, and that function works only if it receives certain items: the room, the date, the start time and the number of people.

The schema is the list of those items. It names each one, states what kind of value it takes and marks which are required, so that a call missing a required item is incomplete. In other words, the schema is the clerk's form, with one box for each item.

Such a structure is visible because the list is written down and handed to the Model before any call is made. Anyone who reads the schema therefore knows exactly which items a call must contain, and each call can be checked against it.

**In a 2025 study, users' requests left out one item that a tool's schema required, and Models called the tool with an invented item in 24 to 95 percent of cases, depending on the Model.** The situation the study set up is the clerk's situation almost exactly. Each request asked for something a tool could do, yet it omitted one of the items the schema marked as required, so a complete call could not be built from the request alone. In the meeting-room example, this would be a user who names the room, the date and the number of people but never mentions a start time.

A Model in that position holds a form with one box it cannot fill from its papers. The calls were made all the same, and the empty box arrived at the tool holding a value that nobody had supplied. Although the rate differed widely from one Model to another, the lowest was still about one case in four. A written list of required items, in other words, did not stop the invention.

## An implicit structure: the shape of an argument

A discourse structure is the way the parts of a text relate to one another, such as a comparison, an explanation of a cause, or a concession followed by a reply. In short, it is the shape an argument takes. Like a tool's schema, it requires certain things to be present, but its roles are listed nowhere, which makes it an implicit structure.

Consider a comparison set beside a tool call. Both carry requirements that must be met, and the difference lies in where those requirements are kept. The schema of a tool names each required item, so anyone can check a call against the list and see what is absent. A comparison, on the other hand, needs a second thing to compare with, and no list says so. Any sentence that begins "faster than" has already opened a place for that second thing, whether or not the writer has one to put there. The requirement is as strict as a required item in a schema, though it is recorded only in the form of the sentence itself.

A Model that is asked to build a discourse structure in prose, with no account taken of the Roles that structure requires, generates claims nobody intended. The request names the shape and leaves the Roles to be found during the writing, so any Role the supplied information does not cover is still open when the sentence reaches it.

Suppose a Model is told to explain why a release was delayed, and its notes record only the delay and the new date. An explanation of a cause requires a cause, and because the notes hold none, the Model supplies one: "the team needed more time for testing." The sentence reads well, which is exactly the problem, since a reader cannot tell it apart from the sentences that rest on the notes.

A tool call with an invented item can at least be checked against the schema. In prose, however, the invented cause arrives as a claim of the output itself, and the output now asserts something that no one ever decided to say.

I gave a Model patterns for explanations together with my own material.

The arrangement looked safe. Each pattern was a shape for an explanation, and the material was mine, so every sentence the Model wrote should have rested on what I had supplied.

Seen from inside a pattern, however, the picture changes. A pattern is a discourse structure with roles of its own, and some of those roles had no counterpart in my material. Because a pattern lists its roles nowhere, nothing marked them as empty, and the gaps could not be seen when the pattern and the material were laid side by side.

What does a Model do with a role it must fill when the material offers nothing to put there?

It fills the role anyway. Each of those roles came back occupied, some by causes my material never gave and others by vocabulary it did not hold.

At first glance, this result seems to contradict the arrangement itself. The material had been written to support its claim, and anyone reading it would have judged it sufficient, since each point appeared to follow from the one before.

The arrangement was sound, however, and what failed was the premise that the material was complete. It appeared sufficient because a reader supplies the missing parts without noticing, much as the writer did when setting it down.

Two kinds of things were absent. Some were implicit Roles, which an explanation required but which never appeared directly in the text. The others were relationships between the parts, such as which point was the cause of which, and these had been understood by the writer but never explicitly stated.

A Model has only the text. Where a person reads a relationship into the gap between two sentences, the Model meets a Role with nothing in it.

## The structure is settled before the prose is written

Nevertheless, a work-related output has to serve its purpose, and that requires holding the Model to a structure. If the Model were free to return whatever shape the supplied information happened to fill, whoever receives the output could not use it.

Consider, for example, a tool that books a meeting room. The tool runs only when the call carries every item its schema lists, so a call that omits the date is of no more use than no call at all. An implicit structure binds in the same way: a manager who asks which of two suppliers to choose needs a comparison, and a report that describes one supplier alone leaves the choice unmade, however accurate each of its sentences is.

The structure therefore stays, and with it the boxes that the supplied information may not cover. How, then, can a Model be held to a structure without being left to fill the gaps on its own?

A stricter instruction can be given and the finished output can be checked, yet an earlier step is open whenever the input holds information about the subject of the output: a Planning stage can settle a part of the implicit structure of the output before any prose is generated.

Recall the clerk and the form. Before the clerk picks up a pen, someone goes through the papers and notes beside each box which paper answers it, so that the clerk copies wherever a note stands and the boxes without one are plain to see.

For the manager's two suppliers, the Planning stage reads the input and fixes which suppliers are compared and on which points, and because that decision is taken from the input, the comparison the Model later writes already has its second thing. Only a part of the structure is settled in this way. That part, though, is decided while the supplied information can still be consulted, and this timing is the whole contribution of a Planning stage.

A 2019 study put this timing to a test. In short, it asked whether a generator adds less of its own when a plan stands between the facts and the sentences.

The study gave the same sets of facts to two neural text generators and asked each to write the facts as sentences. For the first generator a program settled a plan beforehand and the sentences were written from that plan, whereas the second wrote directly from the facts.

The study then counted two kinds of error in what came back: a fact that the set did not hold, and a fact that the set held once but the sentences stated again. The generator that wrote from the plan produced 3 invented or repeated facts, while the generator that wrote directly from the facts produced 29.

The facts were the same on both sides, so the supply of information cannot explain the gap. The plan had fixed three things before any sentence was written: the order of the facts, which facts share a sentence, and which entity of each fact comes first.

Read in this way, the study shows that settling a structure before the prose is generated reduces what a Model invents. However, its result stops short of the implicit structure, because the facts of that study were complete and were already stated as who does what to whom.

Each fact, for example, named an entity, a relation and a second entity. Since every role was labelled in advance and every fact was present, the program had only to arrange what it was given, and the plan could be computed without anyone asking what the output still required.

A work-related input seldom arrives in that form. The manager's notes on two suppliers may give a price for one and a delivery time for the other, while no line of them says that a comparison needs both points for both suppliers. The study therefore does not show how an implicit structure is found.

What, then, should be done when an output is to be produced from given information?

A clearer instruction, a more capable Model, a check on the finished text: each of these has its use. The argument so far, however, points to the stage that comes before any prose is generated, where a Planning stage should settle as much of the structure of the output as it can, the implicit structure included.

A reader of a finished output sees only fluent sentences, and so it is natural to suppose that its reliability was decided in the writing. Much of it was decided earlier, because every part of the structure still open when the writing begins is a box the Model must fill, whether or not the supplied information covers it. Whatever the Planning stage settles is instead matched against the input, or shown to be missing while a person can still recognize the gap, so that fewer parts are left for the Model to fill with information that was never supplied.

And the Model fills them without leaving a mark.

*The prose of this article was written by Claude from statements I wrote and reviewed.*
