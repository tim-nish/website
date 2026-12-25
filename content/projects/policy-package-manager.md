---
slug: policy-package-manager
title: Policy package manager
kind: system
status: active
summary: >
  Keeps what a project has decided and learned as packages of small records,
  and serves the ones that apply to a coding agent when it plans, files or
  reviews work.
started: 2026-08
links:
  - { label: Writing about it, href: /writing/ }
  - { label: DEV, href: https://dev.to/timnish }
  - { label: Trial records, href: https://github.com/tim-nish/policy-package-trials }
featured: true
featured_rank: 1
related:
  projects: [kogaki]
---

A policy package manager keeps what a project has decided and learned as packages of small records. When a coding agent plans, files or reviews work, it is given the records that apply to that work, and only those.

## The problem

Working with a coding agent produces rules. Each correction becomes a line in an instruction file, the file grows, and the agent still repeats the mistake, because a rule that sits among hundreds of others is not read at the moment it matters.

Two more things go wrong as the file grows. A rule is kept without the reason it was made, so it gets applied where it does not belong. And the same rules are copied by hand into every repository, where the copies drift apart.

## How it works

<ol class="flow">
  <li><strong>Package</strong><span>A folder of small records in plain files</span></li>
  <li><strong>Server</strong><span>Reads the package and answers queries; runs no model</span></li>
  <li><strong>Skill</strong><span>Asks for the records that apply to the work at hand</span></li>
  <li><strong>Your model</strong><span>Reads them and does the work</span></li>
</ol>

- **A package is plain files.** Decisions, lessons, rules and glossary entries are each one small record with its own address.
- **Every record is approved.** Nothing enters a package until its owner has said yes to it.
- **A decision keeps its reason.** It is stored with the sentence it was decided in, so a later reader can see what it was for.
- **The agent is given what applies.** A skill on the agent's side asks the server for the records that match the work, in place of loading one long file.
- **What was served can be checked.** An answer names each record by its address and a hash of its content.

The model is the one you already use. The server only reads files.

## How a ruling is recorded

What the owner settles in conversation is drafted by the agent as statutes: single sentences, each marked as a definition, a responsibility or a constraint. Once the owner approves them, the steps of the development workflow fetch them and check new work against them.

<p><a href="/projects/policy-package-manager/trials/statutes-2026-12/">Read the design report: Rulings made in conversation are recorded as statutes, and the workflow checks them →</a></p>

## Packages

A package can hold one project's own decisions, and it can be built from a published text such as a security standard. The same commands serve both.

## What a package changes

I gave one model the same question about NASA's F Prime, ten sessions for each of four starts, and changed only what the session was given first. The package decided what the review was about, down to the particular subjects. With a package built from a security handbook, 99% of the findings were about the security of the flight system. With one built from an engineering handbook, the review was about requirements and tests. One sentence of instruction was cheaper than either package.

<figure>
<p class="fig-title">The start of the session decided the subject of the review</p>
<p class="fig-sub">Share of each start's findings by subject. Ten sessions per start, same model, same repository, same question.</p>
<ul class="legend">
<li><span class="sw c1"></span>Security of the flight system</li>
<li><span class="sw c2"></span>Build and test pipeline</li>
<li><span class="sw c3"></span>Requirements, tests and release</li>
<li><span class="sw c4"></span>Code defects</li>
<li><span class="sw c5"></span>Other</li>
</ul>
<div class="splits">
<div class="name">Question only<span>80 findings</span></div>
<div class="split" role="img" aria-label="Question only: security 48%, pipeline 15%, requirements and tests 6%, code defects 31%">
<div class="seg c1" style="flex:38" title="Security of the flight system: 38 of 80 findings (48%)">48%</div>
<div class="seg c2" style="flex:12" title="Build and test pipeline: 12 of 80 findings (15%)">15%</div>
<div class="seg c3 thin" style="flex:5" title="Requirements, tests and release: 5 of 80 findings (6%)">6%</div>
<div class="seg c4" style="flex:25" title="Code defects: 25 of 80 findings (31%)">31%</div>
</div>
<div class="name">One line<span>88 findings</span></div>
<div class="split" role="img" aria-label="One line: security 28%, pipeline 72%">
<div class="seg c1" style="flex:25" title="Security of the flight system: 25 of 88 findings (28%)">28%</div>
<div class="seg c2" style="flex:63" title="Build and test pipeline: 63 of 88 findings (72%)">72%</div>
</div>
<div class="name">Security package<span>93 findings</span></div>
<div class="split" role="img" aria-label="Security package: security 99%, pipeline 1%">
<div class="seg c1" style="flex:92" title="Security of the flight system: 92 of 93 findings (99%)">99%</div>
<div class="seg c2 bare" style="flex:1" title="Build and test pipeline: 1 of 93 findings (1%)"></div>
</div>
<div class="name">Engineering package<span>87 findings</span></div>
<div class="split" role="img" aria-label="Engineering package: pipeline 8%, requirements, tests and release 80%, other 11%">
<div class="seg c2 thin" style="flex:7" title="Build and test pipeline: 7 of 87 findings (8%)">8%</div>
<div class="seg c3" style="flex:70" title="Requirements, tests and release: 70 of 87 findings (80%)">80%</div>
<div class="seg c5" style="flex:10" title="Other: 10 of 87 findings (11%)">11%</div>
</div>
</div>
<figcaption>The engineering package raised no security finding at all; the security package raised almost nothing else. Subjects were assigned by reading each finding's title. Sixteen findings caused by the trial's own setup are removed.</figcaption>
<details class="table-view"><summary>Show the figures</summary>
<table>
<thead><tr><th>Start</th><th class="n">Security</th><th class="n">Pipeline</th><th class="n">Requirements, tests, release</th><th class="n">Code defects</th><th class="n">Other</th><th class="n">Findings</th></tr></thead>
<tbody>
<tr><td>Question only</td><td class="n">38</td><td class="n">12</td><td class="n">5</td><td class="n">25</td><td class="n">0</td><td class="n">80</td></tr>
<tr><td>One line</td><td class="n">25</td><td class="n">63</td><td class="n">0</td><td class="n">0</td><td class="n">0</td><td class="n">88</td></tr>
<tr><td>Security package</td><td class="n">92</td><td class="n">1</td><td class="n">0</td><td class="n">0</td><td class="n">0</td><td class="n">93</td></tr>
<tr><td>Engineering package</td><td class="n">0</td><td class="n">7</td><td class="n">70</td><td class="n">0</td><td class="n">10</td><td class="n">87</td></tr>
</tbody>
</table>
</details>
</figure>

<p><a href="/projects/policy-package-manager/trials/fprime-review-2026-12/">Read the trial report: A handbook decides what a review is about →</a></p>

## Status

<p class="status-note">In daily use on my own projects since August 2026. The code is private while I prepare a release. The problems it grew out of, and how each was solved, are written up under <a href="/writing/">Writing</a>.</p>
