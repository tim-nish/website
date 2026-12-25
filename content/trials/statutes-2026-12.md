---
slug: statutes-2026-12
title: Rulings made in conversation are recorded as statutes, and the workflow checks them
project: policy-package-manager
date: 2026-12-26
label: Design report
summary: >
  How a policy package records what a project settles in conversation with a
  coding agent: one real ruling as it is held, and how the steps of a
  development workflow read it back.
---

<p class="lede">A project that works with a coding agent settles things in conversation: what a word means, who answers for what, what must not be done. Where do those rulings go, so that months later they are still what the owner approved? In the policy package manager the agent itself picks the rulings out of a discussion. <strong>The agent drafts them as statutes, the owner approves them, and the workflow checks new work against them.</strong> A statute is a single sentence, marked as a definition, a responsibility or a constraint. This page shows one ruling as it is held and how it is used. It reports no measured advantage over other ways of keeping such things, and a later section says why.</p>
<figure>
<p class="fig-title">From a ruling in conversation to a check in the workflow</p>
<div class="setup">
<div class="box"><strong>A ruling in conversation</strong>The owner settles a question while working with the agent.</div>
<div class="arrow" aria-hidden="true">→</div>
<div class="box"><strong>The agent drafts statutes</strong>One sentence for each norm, marked as a definition, a responsibility or a constraint.</div>
<div class="arrow" aria-hidden="true">→</div>
<div class="box changed"><strong>The owner's verdict</strong>The owner reads the drafts and approves or declines them. Only then are they in force.</div>
<div class="arrow" aria-hidden="true">→</div>
<div class="box"><strong>The workflow checks</strong>The steps that plan and admit new work fetch the statutes and refuse what contradicts them.</div>
</div>
<figcaption>The outlined step is the only one that is the owner's. The rest is done by the agent and by programs.</figcaption>
</figure>
<p>A <em class="term">package</em> is a folder of small records in plain files. Three more words are needed from here on. The agent proposes records while it works, which is <em class="term">staging</em>. A program collects the proposals into one file, a <em class="term">batch</em>. The owner approves or declines that file, which is the <em class="term">verdict</em>. Nothing is in force before the verdict, and no file of the package is edited by hand.</p>
<nav aria-label="Contents">
<p class="note"><strong>Contents</strong></p>
<ol>
<li><a href="#one-ruling-is-stored-as-four-kinds-of-record">One ruling is stored as four kinds of record</a></li>
<li><a href="#every-statute-is-one-of-three-kinds-of-norm">Every statute is one of three kinds of norm</a></li>
<li><a href="#statutes-are-checked-at-the-steps-of-a-workflow">Statutes are checked at the steps of a workflow, and decisions are read in discussion</a></li>
<li><a href="#a-rule-states-what-a-named-step-must-check">A rule states what a named step must check before it acts</a></li>
<li><a href="#claude-md-auto-memory-and-the-package-answer-for"><code>CLAUDE.md</code>, auto memory and the package answer for different things</a></li>
<li><a href="#why-no-number-on-this-page-compares-the-package">Why no number on this page compares the package with auto memory</a></li>
<li><a href="#replacement-is-the-unfinished-part-and-what-this">Replacement is the unfinished part, and what this page does not claim</a></li>
</ol>
</nav>
<h2 id="one-ruling-is-stored-as-four-kinds-of-record">One ruling is stored as four kinds of record</h2>
<p>What a conversation settles is not one kind of thing, and the package does not store it as one.</p>
<figure>
<table>
<thead><tr><th>Record</th><th>What it holds</th><th>How it comes to exist</th></tr></thead>
<tbody>
<tr><td><strong>Journey</strong></td><td>The facts of the conversation: who asked what, what was found, what was answered</td><td>Drafted by the agent, approved by the owner</td></tr>
<tr><td><strong>Statute</strong></td><td>One norm that holds from now on</td><td>Drafted by the agent, approved by the owner</td></tr>
<tr><td><strong>Decision</strong></td><td>A position taken on the case at hand, with its reasoning</td><td>Drafted by the agent, approved by the owner</td></tr>
<tr><td><strong>Glossary entry</strong></td><td>One term: its definition and every statute that names it</td><td>Assembled by a program from the statutes</td></tr>
</tbody>
</table>
<figcaption>A fifth kind, the rule, is made from statutes and decisions afterwards and has its own section below.</figcaption>
</figure>
<p>Here is a whole case. Its subject fits in a sentence: <strong>may the agent give the approval on the owner's behalf?</strong> Until 15 December only I could give a verdict, by a click. That day I asked whether a verdict could be given from inside a working session instead.</p>
<blockquote><strong>The journey.</strong> The owner asked whether a verdict can be given from a session in a repository that uses the package. The session found that a tool of the package server can be called by a model without a click. The owner answered that a verdict resembles a merge on GitHub, that the user who owns the package is accountable, and that a model may therefore give a verdict through the server. The session pointed out that the click then no longer bounds what a model can do.</blockquote>
<p class="note">The <em class="term">package server</em> is the program that answers requests from sessions working in other repositories. The records call the agent "the model", and the first of them defines the word.</p>
<p>In conversation that was one answer. From it the agent drafted five statutes and a decision, and these four show how they differ.</p>
<div class="examples wide">
<div class="finding">
<p class="from">Statute · definition</p>
<h3>Model means an AI model that can call a tool of the package server without a click of the user.</h3>
<dl>
<dt>Kind</dt><dd><code>defines</code> <code>model</code></dd>
<dt>What it settles</dt><dd>What the word refers to wherever another record uses it.</dd>
</dl>
</div>
<div class="finding">
<p class="from">Statute · responsibility</p>
<h3>The user who owns a package answers for every verdict given on a batch of the package.</h3>
<dl>
<dt>Kind</dt><dd><code>confers</code> on <code>verdict</code></dd>
<dt>What it settles</dt><dd>Who is accountable, whoever pressed the key.</dd>
</dl>
</div>
<div class="finding">
<p class="from">Statute · constraint</p>
<h3>A model may give a verdict on a batch through the server on the instruction of the user.</h3>
<dl>
<dt>Kind</dt><dd><code>regulates</code> <code>verdict</code></dd>
<dt>What it settles</dt><dd>What is permitted, and on what condition.</dd>
</dl>
</div>
<div class="finding">
<p class="from">Decision</p>
<h3>A verdict was compared with a merge on GitHub, where a model can start the merge and the intent of the user stands behind the merge.</h3>
<dl>
<dt>Kind</dt><dd>none: a decision states no norm</dd>
<dt>What it settles</dt><dd>Nothing for the future. It keeps the reasoning of that day.</dd>
</dl>
</div>
</div>
<p class="note">Wording is lightly simplified: the records name the server and its parts by their own names. All six apply in <code>all</code>. The two statutes not shown are constraints on the server.</p>
<p>All three statutes bind from the verdict until they are replaced or withdrawn. The decision keeps the reasoning of that day, so that a later session asking why the agent may do this finds the comparison with a merge.</p>
<p>Statutes accumulate one ruling at a time. To learn what holds today for the process called "verdict", a reader would have to go through every ruling that ever touched it. A <strong>glossary entry</strong> is that work done by a program: for each term, its definition and the statutes about it that are now in force, with replaced ones left out. Lawyers know the same pair as session laws and a code. Below is part of the entry for the term "verdict", which gathers the statutes that govern that process:</p>
<pre>## Verdict
Verdict means the ruling that a Batch waits for once it has been created.
confers: The User who owns a Package answers for every Verdict given on a Batch of the Package. (…-d2@eef3c4ef3a4bd992) | where: all
regulates: A Model may give a Verdict on a Batch through the Gateway on the instruction of the User. (…-d3@38e41e5e82204bad)</pre>
<p class="note">Shown as the package prints it, with addresses shortened by "…" and the lines from other rulings left out. The entry is also how a statute is found later: by the term it is about.</p>
<h2 id="every-statute-is-one-of-three-kinds-of-norm">Every statute is one of three kinds of norm</h2>
<p>The three statutes above are of three kinds, and the kind is recorded with each. A reader uses a norm to answer a question about the case in front of them, and I have found three such questions.</p>
<figure>
<table>
<thead><tr><th>Kind of norm</th><th>Stored as</th><th>The question it answers</th><th class="n">In force</th></tr></thead>
<tbody>
<tr><td>Definition</td><td><code>defines</code></td><td>What is this?</td><td class="n">110</td></tr>
<tr><td>Responsibility</td><td><code>confers</code></td><td>Whose is it to do or to answer for?</td><td class="n">33</td></tr>
<tr><td>Constraint</td><td><code>regulates</code></td><td>Must it, may it, or must it not be done?</td><td class="n">458</td></tr>
</tbody>
</table>
<figcaption>Counts are the statutes in force in my working package on 25 December 2026: 601 in all.</figcaption>
</figure>
<p>The division is not my invention. Legal theory has long separated rules that impose duties from rules that confer powers, most plainly in H. L. A. Hart's <a href="https://en.wikipedia.org/wiki/The_Concept_of_Law"><cite>The Concept of Law</cite></a>, and statutes have carried definition sections for as long as they have been drafted. What I add is only the practice of recording the kind next to the sentence.</p>
<p>Why this matters to a coding agent is the subject of an earlier article, <a href="/writing/why-readers-read-the-same-sentence-differently/">Why a reviewer, a new colleague and Claude read the same sentence differently</a>. In short: a sentence does not always show its kind, and a reader who has to guess will sometimes use a description as a prohibition. Had the ruling above been kept as one line, "the agent can approve batches if I say so", each later reader would have had to decide whether it defines a term, places accountability or grants a permission. I do not claim that three is the complete number. It is the number my own records have needed.</p>
<h2 id="statutes-are-checked-at-the-steps-of-a-workflow">Statutes are checked at the steps of a workflow, and decisions are read in discussion</h2>
<p>A record that waits to be consulted is usually not consulted. Many people who work with Claude Code have turned their recurring work into <a href="https://code.claude.com/docs/en/skills">skills</a>, reusable commands that each run one part of the job, and have chained them into what Anthropic calls a <a href="https://www.anthropic.com/engineering/building-effective-agents">workflow</a>: steps on a predefined path with programmatic checks, or gates, between them. Mine has four steps. <em class="term">Filing</em> writes an issue. <em class="term">Admission</em> is a gate the issue must pass before any work starts. Implementation and review follow. The names are mine; the shape is common.</p>
<p>Statutes and decisions are read before and at the first two steps, by programs.</p>
<figure>
<p class="fig-title">Where statutes and decisions are read</p>
<div class="setup">
<div class="box"><strong>Discussion</strong>On each message a program fetches the glossary entries for the terms the message uses, with their statutes. The agent queries decisions itself while it forms a plan.</div>
<div class="arrow" aria-hidden="true">→</div>
<div class="box changed"><strong>Filing</strong>A program finds every glossary term the issue uses. The issue must answer each statute on those entries: consistent, or replaced by this issue.</div>
<div class="arrow" aria-hidden="true">→</div>
<div class="box changed"><strong>Admission</strong>The issue is read against those statutes. A contradiction refuses it, with both sentences quoted.</div>
<div class="arrow" aria-hidden="true">→</div>
<div class="box"><strong>Implementation and review</strong>Work starts only on an admitted issue.</div>
</div>
<figcaption>The outlined steps are the checks. Each program states the repository it runs in and receives only the records that apply there.</figcaption>
</figure>
<p>The two kinds of record are therefore used differently. Decisions are material for thinking: an agent asked to design something queries them to learn how earlier cases went, and builds its plan on them. Statutes are checked: once the plan is written down as an issue, a program fetches the statutes on the terms the issue uses, and the issue either stays within them or says outright which one it replaces. A plan cannot drift past a definition only because the agent forgot that the definition existed.</p>
<p>In discussion the reading is not left to the agent's memory either. In a repository set up to use the package, a program run by Claude Code on every message fetches the glossary entries whose terms occur in it, and another refuses an edit that uses a defined term whose entry the session has not read.</p>
<h3>What a step fetches is the law as it stands now</h3>
<p>Because steps act on what they fetch, a replaced norm must stop being fetched. The ruling above contains an example. Three days earlier I had laid down that the package server carries no operation on batches at all. Letting the agent give a verdict through the server contradicts that, so the agent proposed a replacement when it staged the ruling, and my verdict approved it.</p>
<figure>
<div class="chain">
<div class="box"><strong>Statute · 12 December</strong>The server carries no operation on batches.</div>
<div class="arrow" aria-hidden="true"><span>superseded by</span>→</div>
<div class="box changed"><strong>Statute · 15 December</strong>The server carries the giving of a verdict on a waiting batch and the listing of the waiting batches, and carries no other operation on batches.</div>
<div class="arrow" aria-hidden="true"><span>so a step fetches</span>→</div>
<div class="box"><strong>What is read</strong>The statute of 15 December only. The older one is listed on request, marked superseded.</div>
</div>
<figcaption>The older text is kept on record. Wording simplified as above.</figcaption>
</figure>
<p>The same holds for definitions. A term has one definition in force: a second definition of a term that a standing statute already defines is refused before it can reach a verdict, and the only way to change a definition is to replace or withdraw it. Either is proposed through staging and approved by a verdict.</p>
<h2 id="a-rule-states-what-a-named-step-must-check">A rule states what a named step must check before it acts</h2>
<p>A statute reaches a step only when the issue uses its term. Some norms are about something no issue mentions, and they cannot wait for that.</p>
<p>An example from my own work is code comments. The comments Claude wrote had grown: each carried the history of earlier decisions and the alternatives that had been considered. A statute defining "comment" would not have helped, since comments are an existing thing and their definition was not in doubt. A decision did state the policy, on 23 October. Nothing changed, because no step received it: an issue about a parser does not mention comments, so nothing fetched the decision while the code was being written.</p>
<p>A <em class="term">rule</em> closes that gap. It is composed from one or more decisions or statutes, states in short form what must be checked, and names its <em class="term">enforcer</em>: the step that receives it on every run, whatever the issue is about.</p>
<div class="examples">
<div class="finding">
<p class="from">Rule</p>
<h3>A comment points to the record and never copies it</h3>
<dl>
<dt>In plain words</dt><dd>A comment in a program points to the record that holds its reason and states the one fact the code below it depends on. Anything the cited record already holds, such as history, the argument or the alternatives, is a copy and is cut back to the pointer. If no record holds the reason yet, it is written into one first.</dd>
<dt>Applies in</dt><dd><code>all</code></dd>
<dt>Enforcer</dt><dd><code>code-edit</code>, the implementation step</dd>
<dt>Composed from</dt><dd>the decision of 2026-10-23</dd>
</dl>
</div>
</div>
<figure>
<p class="fig-title">Where rules are read</p>
<div class="setup">
<div class="box"><strong>Filing</strong>Asks for the rules addressed to <code>filing</code>.</div>
<div class="arrow" aria-hidden="true">→</div>
<div class="box"><strong>Admission</strong>Asks for the rules addressed to <code>admission</code>. An issue that conflicts with one is refused.</div>
<div class="arrow" aria-hidden="true">→</div>
<div class="box changed"><strong>Implementation</strong>Asks for the rules addressed to <code>code-edit</code>. The comment rule arrives here, in the agent's brief.</div>
<div class="arrow" aria-hidden="true">→</div>
<div class="box"><strong>Review</strong>Asks for the rules addressed to review.</div>
</div>
<figcaption>Every step asks on every run. The outlined step is where the rule above is delivered.</figcaption>
</figure>
<p>A rule lays down nothing new: it is composed from decisions and statutes already in force. What it adds is the step that must check it. Naming an enforcer enforces nothing on its own; the field is only an address. What makes it work is that the program running the implementation step asks the package for the rules addressed to <code>code-edit</code> in this repository, and puts the text it receives into the brief the agent works from.</p>
<h2 id="claude-md-auto-memory-and-the-package-answer-for"><code>CLAUDE.md</code>, auto memory and the package answer for different things</h2>
<p>Claude Code already gives a project two places to keep what it has agreed. <code>CLAUDE.md</code> holds instructions that a person writes and that every session is given when it starts. <a href="https://code.claude.com/docs/en/memory">Auto memory</a> holds what the documentation calls notes: what Claude writes down for itself from corrections and preferences, and later rewrites or deletes as it sees fit.</p>
<p>Each of the two answers for something. <code>CLAUDE.md</code> answers for what a session is told at its start. Auto memory answers for carrying what the agent learned in one conversation into the next. Neither answers for a ruling staying as it was approved. An instruction file is edited in place by whoever opens it. A note is the agent's own, and nobody approves it or learns that it changed. The package answers for exactly that one thing, and pays for it by being absent from a session until something fetches it.</p>
<p>So I use all three. <code>CLAUDE.md</code> still tells every session how the repository works, auto memory still carries the agent's own observations, and the package holds what I have ruled.</p>
<figure>
<p class="fig-title">Three places, three jobs</p>
<p class="fig-sub">My own reading of the Claude Code documentation and of the design described above. No cell is a measurement.</p>
<table>
<thead><tr><th></th><th><code>CLAUDE.md</code></th><th>Auto memory</th><th>Package</th></tr></thead>
<tbody>
<tr><td><strong>What does it answer for?</strong></td><td>What every session is told at its start</td><td>Carrying what the agent learned into the next conversation</td><td>Keeping what the owner approved</td></tr>
<tr><td><strong>Who answers for an entry?</strong></td><td>Whoever edits the file</td><td>Nobody. The agent writes and deletes on its own judgment</td><td>The owner, through each verdict</td></tr>
<tr><td><strong>When is it read?</strong></td><td>At the start of every session</td><td>The index at the start, a note when the agent opens it</td><td>When a message or an issue uses a term, and at each step of the workflow</td></tr>
<tr><td><strong>How does an entry change?</strong></td><td>It is edited in place</td><td>It is rewritten or deleted in place</td><td>Only by a record that replaces it. The old one stays on record</td></tr>
<tr><td><strong>How is it decided where it applies?</strong></td><td>By where the file sits</td><td>By the project folder</td><td>Each record names the repositories it applies in</td></tr>
<tr><td><strong>What does recording cost?</strong></td><td>An edit by hand</td><td>Nothing</td><td>A verdict</td></tr>
</tbody>
</table>
<figcaption>On the last row: the agent writes the staged items itself as it works. The staging command prints the form a staged item must take, and the agent uses it to judge whether an event is worth staging and to draft the records. That costs the owner nothing beyond an occasional "stage that" in discussion. The owner's real cost is reading a batch and giving the verdict.</figcaption>
</figure>
<h2 id="why-no-number-on-this-page-compares-the-package">Why no number on this page compares the package with auto memory</h2>
<p>For several days in December I tried to show, with a number, that a session working from the package does better than a session working from <code>CLAUDE.md</code> and auto memory. Four attempts came out even.</p>
<ul class="predictions">
<li><span class="verdict">Even</span><span><strong>The same records as a folder of documents, against the package.</strong> Twenty-four requests that each broke one recorded norm. The session named the norm in 24 of 24 with the folder and 23 of 24 with the package.</span></li>
<li><span class="verdict">Even</span><span><strong><code>CLAUDE.md</code> and the auto memory folder, against the package.</strong> 105 requests rebuilt from one month of my own corrections. An objection stated the norm outright in 89 with the first and 85 with the package. A package session used about 211,000 tokens against 178,000.</span></li>
<li><span class="verdict">Even</span><span><strong>Both judged against a published standard.</strong> Seven clauses of NIST SP 800-218. The two received the same verdict on six.</span></li>
<li><span class="verdict">Even</span><span><strong>An audit of what each holds.</strong> Auto memory stated plainly 32 of 90 sampled records of the package. The package stated plainly 18 of 46 sampled rulings in auto memory. Neither holds the other's content.</span></li>
</ul>
<p>The results are even because of the previous section. A claim of the form "X is better than Y on Z" assumes that X and Y both answer for Z. Keeping a definition unchanged until its owner changes it is something only the package was given to do; auto memory is meant to be rewritten freely.</p>
<p>That leaves a comparison nothing to find at either end. Early on, both hold the same sentence, so the only thing left to compare is whether a session finds it, and both are found well. A difference can appear only after a note has been rewritten, deleted or contradicted in the course of real work. That takes months and cannot be staged without scripting the answer. What it would then show is that auto memory changed entries without approval and the package did not, which restates how the two are built. Measured the other way, on the effort of recording, auto memory wins for the same reason. So I stopped looking for the number.</p>
<h2 id="replacement-is-the-unfinished-part-and-what-this">Replacement is the unfinished part, and what this page does not claim</h2>
<p>Replacement works when the agent names the record it replaces, as in the example above. For months nothing checked whether a new record contradicted an older one that had not been named, so some positions I had overturned stayed in force. Ten statutes and 25 decisions are marked superseded. When I audited 34 replacements, the older position was still stated by some other record in 11. These surfaced in discussion, when the agent cited a position I knew I had reversed, and each was corrected through a staged item and a verdict. I am working on this now: a new decision is already compared with the decisions in force when its batch is created. I regard what remains as an omission to repair, not as a limit of the approach.</p>
<p>Beyond that, this page does not claim a measured benefit. That a project is better off after months of keeping its rulings this way is my belief from doing so since the summer of 2026, and nothing here demonstrates it. It does not claim that three kinds of norm are all there are. And it does not claim that this works for a team, since one person has answered for every verdict in the package shown.</p>
<p>The package and the program that serves it stay private for the time being, because I do not yet know whether anyone else wants them. The records shown are simplified in wording as each note says.</p>
