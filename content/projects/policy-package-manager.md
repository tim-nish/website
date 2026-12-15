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

## Packages

A package can hold one project's own decisions, and it can be built from a published text such as a security standard. The same commands serve both.

## Status

<p class="status-note">In daily use on my own projects since August 2026. The code is private while I prepare a release. The problems it grew out of, and how each was solved, are written up under <a href="/writing/">Writing</a>.</p>
