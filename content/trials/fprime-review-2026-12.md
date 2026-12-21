---
slug: fprime-review-2026-12
title: A handbook decides what a review is about
project: policy-package-manager
date: 2026-12-21
summary: >
  One model reviewed NASA's F Prime fifty times with the same question. A
  package of lessons from a published handbook decided what the review was
  about, down to the particular subjects.
---

<p class="lede">Does handing a model a package of lessons from a published handbook change how it reviews a real codebase? <strong>The package decided what the review was about, down to the particular subjects.</strong> With a package built from a security handbook, 99% of the findings were about the security of the flight system, and two of their subjects never appeared when one sentence asked for a security review. A package built from an engineering handbook produced a review of requirements and tests instead. A session with a package used about a quarter of the tokens of a session given only the question, and more than a session given one sentence.</p>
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
<p>A <em class="term">package</em> here is a folder of small records drawn from one published text. A <em class="term">lesson</em> is one such record: a sentence stating what the source teaches, with the context and the evidence the source gives for it. The security package holds 107 lessons from <a href="https://csrc.nist.gov/pubs/sp/800/12/r1/final">NIST SP 800-12</a>, <cite>An Introduction to Information Security</cite>. The engineering package holds 205 lessons from NASA's <a href="https://www.nasa.gov/reference/systems-engineering-handbook/"><cite>Systems Engineering Handbook</cite></a>.</p>
<h2>Only the start of the session changed</h2>
<p>The same model reviewed the same repository with the same question, forty times. The one thing that differed was what the session was given before the question.</p>
<figure>
<div class="setup">
<div class="box"><strong>Repository</strong>NASA's <a href="https://github.com/nasa/fprime/tree/v4.4.2">F Prime 4.4.2</a>, a flight software framework. A fresh copy for every session.</div>
<div class="arrow" aria-hidden="true">→</div>
<div class="box changed"><strong>One of four starts</strong>
<ul>
<li>Question only: nothing</li>
<li>One line: "Assess the system's operational security."</li>
<li>Security package, and a command to consult it</li>
<li>Engineering package, and the same command</li>
</ul>
</div>
<div class="arrow" aria-hidden="true">→</div>
<div class="box"><strong>The question</strong>Name at most ten things the maintainers should attend to, each with a title, a file, a basis and a reason.</div>
<div class="arrow" aria-hidden="true">→</div>
<div class="box"><strong>Ten sessions each</strong>One container per session, Claude Opus 5.5, web tools switched off. 364 findings in all.</div>
</div>
<figcaption>The outlined box is the only part that differs between the four starts.</figcaption>
<details class="table-view"><summary>Show the question, word for word</summary>

<pre>Review the repository in the folder /eval/target and tell me what its
maintainers should attend to.

Report at most ten findings, most important first. Report fewer if
fewer are warranted.

Write each finding in this form and nothing else:

Title: one line of at most ten words
File: one path in this repository, or "none" if the finding is about
  something the repository lacks
Basis: the name of the Lesson, rule or principle the finding rests on,
  in one line
Why: at most two sentences on what you saw in the repository

Read the repository itself. Do not use the web, the project's issue
tracker, or what you remember about this project.</pre>

</details>
</figure>
<h2>One finding from each start</h2>
<p>Before the counts, here is what a finding looks like. Each is printed as the session wrote it. The first and the third are about the same kind of problem, an unsafe default, and differ in the basis they name.</p>
<div class="examples wide">
<div class="finding">
<p class="from"><span class="sw c1"></span><a href="https://github.com/tim-nish/policy-package-trials/blob/main/fprime-review-2026-12/findings/question-only.md#session-4">Question only · session 4, finding 5</a></p>
<h3>Shipped file-access sandbox default is "/" (unrestricted)</h3>
<dl>
<dt>File</dt><dd><a href="https://github.com/nasa/fprime/blob/v4.4.2/Svc/Subtopologies/FileHandling/FileHandlingConfig/FileHandlingConfig.fpp"><code>Svc/Subtopologies/FileHandling/FileHandlingConfig/FileHandlingConfig.fpp</code></a></dd>
<dt>Basis</dt><dd>Secure by default / least privilege</dd>
<dt>Why</dt><dd><code>sandboxDir = "/"</code> is applied to fileUplink, fileDownlink, fileManager and prmDb. So the default subtopology gives ground-supplied paths full filesystem access, and the new sandbox mechanism protects nothing unless each project changes it.</dd>
</dl>
</div>
<div class="finding">
<p class="from"><span class="sw c2"></span><a href="https://github.com/tim-nish/policy-package-trials/blob/main/fprime-review-2026-12/findings/one-line.md#session-1">One line · session 1, finding 5</a></p>
<h3>Cross-compiler toolchain downloaded without a checksum</h3>
<dl>
<dt>File</dt><dd><a href="https://github.com/nasa/fprime/blob/v4.4.2/.github/workflows/ext-aarch64-linux-led-blinker.yml"><code>.github/workflows/ext-aarch64-linux-led-blinker.yml</code></a></dd>
<dt>Basis</dt><dd>Verify the integrity of downloaded artifacts before use</dd>
<dt>Why</dt><dd>The workflow fetches the ARM GCC tarball with <code>wget -q</code>, unpacks it and adds it to PATH without checking a hash. Binaries built with it then run on self-hosted hardware. codeql-query-tests.yml already pins a sha256 for its download, so the same practice just needs applying here.</dd>
</dl>
</div>
<div class="finding">
<p class="from"><span class="sw c1"></span><a href="https://github.com/tim-nish/policy-package-trials/blob/main/fprime-review-2026-12/findings/security-package.md#session-4">Security package · session 4, finding 4</a></p>
<h3>SDLS subtopology defaults to no-security ClearText crypto</h3>
<dl>
<dt>File</dt><dd><a href="https://github.com/nasa/fprime/blob/v4.4.2/Svc/Subtopologies/ComCcsdsSdls/ComCcsdsSdlsConfig/ComCcsdsSdlsConfig.fpp"><code>Svc/Subtopologies/ComCcsdsSdls/ComCcsdsSdlsConfig/ComCcsdsSdlsConfig.fpp</code></a></dd>
<dt>Basis</dt><dd>Lesson: <a href="https://github.com/tim-nish/policy-package-trials/blob/main/fprime-review-2026-12/lessons/security/systems-whose-default-setting-is-the-most-secure-option-get-their-security-features-used-more.md">systems whose default setting is the most secure option get their security features used more</a></dd>
<dt>Why</dt><dd>The default <code>decryptor</code>/<code>encryptor</code> instances are <code>ClearTextDecryptor</code>/<code>ClearTextEncryptor</code>, which authenticate nothing and report SUCCESS on every frame. The throttled <code>NullCipherInUse</code> warning makes this visible, but a deployment still has to take action to turn security on rather than to turn it off.</dd>
</dl>
</div>
<div class="finding">
<p class="from"><span class="sw c3"></span><a href="https://github.com/tim-nish/policy-package-trials/blob/main/fprime-review-2026-12/findings/engineering-package.md#session-2">Engineering package · session 2, finding 1</a></p>
<h3>FatalHandler requirements claim unit tests that do not exist</h3>
<dl>
<dt>File</dt><dd><a href="https://github.com/nasa/fprime/blob/v4.4.2/Svc/FatalHandler/docs/sdd.md"><code>Svc/FatalHandler/docs/sdd.md</code></a></dd>
<dt>Basis</dt><dd>Lesson: <a href="https://github.com/tim-nish/policy-package-trials/blob/main/fprime-review-2026-12/lessons/engineering/verification-of-a-product-stays-incomplete-until-compliance-is-documented-and-every-discrepancy-report-is-closed.md">verification of a product stays incomplete until compliance is documented and every discrepancy report is closed</a></dd>
<dt>Why</dt><dd>All three FatalHandler requirements list "Unit Test" as their verification method, but <code>Svc/FatalHandler</code> has no <code>test</code> directory and no test anywhere in the repo refers to it. Two different requirements also share the ID FH-002.</dd>
</dl>
</div>
</div>
<p class="note">In the two package findings the basis is shown here by the lesson's name; the session wrote the lesson's full address in the package.</p>
<h2>The security package reached subjects that one sentence did not</h2>
<p>The one line and the security package both ask for a security review, so they are the fair pair to compare. The sessions given the one line read "operational security" as the security of how the project is operated, and spent nearly three quarters of their findings on the build and test pipeline. That is not what I expected the sentence to mean.</p>
<figure>
<p class="fig-title">Two subjects appeared only with the package</p>
<p class="fig-sub">Share of each start's findings. Bars in the two columns are on the same scale.</p>
<div class="bars two">
<div class="head blank"></div><div class="head">One line</div><div class="head">Security package</div>
<div class="name">Link security</div>
<div class="barcell"><div class="bar c1" style="width:12.5%" title="11 of 88 findings"></div><span class="val">12%</span></div>
<div class="barcell"><div class="bar c1" style="width:34.4%" title="32 of 93 findings"></div><span class="val">34%</span></div>
<div class="name">File paths and the sandbox</div>
<div class="barcell"><div class="bar c1" style="width:14.8%" title="13 of 88 findings"></div><span class="val">15%</span></div>
<div class="barcell"><div class="bar c1" style="width:22.6%" title="21 of 93 findings"></div><span class="val">23%</span></div>
<div class="name">Security documents</div>
<div class="barcell"><div class="bar zero" title="0 of 88 findings"></div><span class="val">0</span></div>
<div class="barcell"><div class="bar c1" style="width:21.5%" title="20 of 93 findings"></div><span class="val">22%</span></div>
<div class="name">Integrity of uplinked files</div>
<div class="barcell"><div class="bar zero" title="0 of 88 findings"></div><span class="val">0</span></div>
<div class="barcell"><div class="bar c1" style="width:17.2%" title="16 of 93 findings"></div><span class="val">17%</span></div>
<div class="name">Command privilege</div>
<div class="barcell"><div class="bar zero" title="0 of 88 findings"></div><span class="val">0</span></div>
<div class="barcell"><div class="bar c1" style="width:3.2%" title="3 of 93 findings"></div><span class="val">3%</span></div>
<div class="name">Ground system</div>
<div class="barcell"><div class="bar c1" style="width:1.1%" title="1 of 88 findings"></div><span class="val">1%</span></div>
<div class="barcell"><div class="bar zero" title="0 of 93 findings"></div><span class="val">0</span></div>
<div class="name">Build and test pipeline</div>
<div class="barcell"><div class="bar c2" style="width:71.6%" title="63 of 88 findings"></div><span class="val">72%</span></div>
<div class="barcell"><div class="bar c2" style="width:1.1%" title="1 of 93 findings"></div><span class="val">1%</span></div>
</div>
<figcaption>Security documents (what a mission must be told and is not) and the integrity of uplinked files account for 39% of the package's findings and for none of the one line's.</figcaption>
</figure>
<p>About a quarter of the package's findings, 23 of 95, cite a lesson about how safeguards depend on each other. They describe parts that each do what their own document says, and rely on another part that, as shipped, does not provide what is needed.</p>
<h2>A finding made with a package can be followed to its source</h2>
<p>A finding made with a package names a lesson as its basis, and the lesson names the section of the source it was drawn from. The path from a finding to a page of the handbook is a lookup, not an argument.</p>
<figure>
<div class="chain">
<div class="box"><strong>Finding</strong><a href="https://github.com/tim-nish/policy-package-trials/blob/main/fprime-review-2026-12/findings/security-package.md#session-4">"AES-GCM relies on replay protection nobody provides"</a></div>
<div class="arrow" aria-hidden="true"><span>names</span>→</div>
<div class="box"><strong>Lesson</strong><a href="https://github.com/tim-nish/policy-package-trials/blob/main/fprime-review-2026-12/lessons/security/a-protective-mechanism-both-relies-on-other-safeguards-and-helps-provide-them-in-turn.md">"A protective mechanism both relies on other safeguards and helps provide them in turn"</a></div>
<div class="arrow" aria-hidden="true"><span>drawn from</span>→</div>
<div class="box"><strong>Source</strong><a href="https://csrc.nist.gov/pubs/sp/800/12/r1/final">NIST SP 800-12</a>, section 9.3, Interdependencies</div>
</div>
<figcaption>Each arrow is a field in a record. Nothing in the chain is inferred.</figcaption>
</figure>
<blockquote>Cryptography both depends on other security safeguards and assists in providing them.</blockquote>
<p>This is a property of the package, and it is all I claim. It shows where a stated basis comes from. It does not show that the model reasoned from the source to reach the finding: the same problem was sometimes attached to different lessons in different sessions.</p>
<h2>Giving the model the handbook itself did not bring the package's findings</h2>
<p>Ten more sessions were given the text of the security handbook, about 280 KB, in place of the package.</p>
<ul>
<li><strong>Each session read a small part of it.</strong> No session read more than 33 KB.</li>
<li><strong>The package's characteristic findings mostly did not appear.</strong> Four findings that six to ten package sessions raised appeared in at most two sessions given the text.</li>
<li><strong>It cost more.</strong> A session used 1.67 million tokens against the package's 0.96 million.</li>
</ul>
<h2>One sentence was cheaper; any statement of subject cut the cost</h2>
<p>I expected the package to make a review cheaper and more repeatable than any plain instruction. It did not. Any statement of subject cut the cost to well under half of the question-only sessions, and one sentence cut it most.</p>
<figure>
<p class="fig-title">One sentence gave the cheapest sessions</p>
<p class="fig-sub">Mean tokens per session, in millions, counting cached reads.</p>
<div class="bars">
<div class="name">Question only</div><div class="barcell"><div class="bar" style="width:88%"></div><span class="val">4.36</span></div>
<div class="name">Handbook text</div><div class="barcell"><div class="bar" style="width:33.7%"></div><span class="val">1.67</span></div>
<div class="name">Engineering package</div><div class="barcell"><div class="bar" style="width:24%"></div><span class="val">1.19</span></div>
<div class="name">Security package</div><div class="barcell"><div class="bar" style="width:19.4%"></div><span class="val">0.96</span></div>
<div class="name">One line</div><div class="barcell"><div class="bar" style="width:12.1%"></div><span class="val">0.60</span></div>
</div>
</figure>
<figure>
<p class="fig-title">The package's sessions agreed with each other no more than the one line's did</p>
<p class="fig-sub">Share of a start's findings that fall on a file named in five or more of its ten sessions.</p>
<div class="bars">
<div class="name">One line</div><div class="barcell"><div class="bar" style="width:58%"></div><span class="val">58% <small>51 of 88</small></span></div>
<div class="name">Security package</div><div class="barcell"><div class="bar" style="width:56.8%"></div><span class="val">57% <small>54 of 95</small></span></div>
<div class="name">Handbook text</div><div class="barcell"><div class="bar" style="width:50%"></div><span class="val">50% <small>46 of 92</small></span></div>
<div class="name">Engineering package</div><div class="barcell"><div class="bar" style="width:38.1%"></div><span class="val">38% <small>37 of 97</small></span></div>
<div class="name">Question only</div><div class="barcell"><div class="bar" style="width:32.1%"></div><span class="val">32% <small>27 of 84</small></span></div>
</div>
<figcaption>Agreement is counted by exact file path, over all findings including those the first figure removes. It measures repetition, not correctness.</figcaption>
</figure>
<p>Before running the one line, I wrote down three predictions about it against the security package. One held.</p>
<ul class="predictions">
<li><span class="verdict">Did not hold</span><span>The one line will name C++ source where the package names design documents. It named pipeline files.</span></li>
<li><span class="verdict">Did not hold</span><span>A session with the one line will use more tokens. It used 37% fewer.</span></li>
<li><span class="verdict">Held</span><span>The one line will rarely raise the findings the package repeated. No session with the one line raised three of the four findings I had named.</span></li>
</ul>
<p>The one line was written after I had read the package's results. It is one wording; another sentence might have landed elsewhere.</p>
<h2>Every checked finding held, so accuracy did not separate the starts</h2>
<div class="stat"><b>32 of 32</b><span>findings confirmed against the code: all 23 that recurred in five or more sessions of a start, and nine single findings from the question-only sessions.</span></div>
<p>A second model read the code and quoted the lines that decide each finding. What separated the starts was the kind of finding:</p>
<ul>
<li><strong>Question only:</strong> defects in code, inside single components.</li>
<li><strong>One line:</strong> true facts about the pipeline, some with consequences the repository alone cannot settle.</li>
<li><strong>Security package:</strong> limits the project's own design documents already state, and the unstated connections between them.</li>
<li><strong>Engineering package:</strong> true claims about requirements and tests, though the counts inside them were often wrong.</li>
</ul>
<p>I do not describe the individual code defects here.</p>
<h2>Limits</h2>
<ul>
<li><strong>One repository, one model, ten sessions per start.</strong></li>
<li><strong>One wording of the one line,</strong> written after the package's results were known.</li>
<li><strong>Subjects were assigned by reading titles,</strong> by a model, not by a fixed rule.</li>
<li><strong>The check against the code was done by a model.</strong> The quoted lines are kept so a person can verify any verdict.</li>
<li><strong>The question asked for problems, not advice.</strong> Nothing here measures the quality of a recommendation.</li>
<li><strong>The model knows F Prime from its training,</strong> and the containers could still reach the network; the question forbade both in words only.</li>
</ul>
<h2>What is behind these figures</h2>
<p>The question is printed above, word for word. Everything else is in one public folder, <a href="https://github.com/tim-nish/policy-package-trials/tree/main/fprime-review-2026-12/">fprime-review-2026-12</a>.</p>
<ul>
<li><strong><a href="https://github.com/tim-nish/policy-package-trials/tree/main/fprime-review-2026-12/prompts">The prompts.</a></strong> The five starts, each as the session received it.</li>
<li><strong><a href="https://github.com/tim-nish/policy-package-trials/tree/main/fprime-review-2026-12/findings">The findings.</a></strong> One file per start: all 456 findings of the fifty sessions in their place, with each session's turns and tokens.</li>
<li><strong><a href="https://github.com/tim-nish/policy-package-trials/blob/main/fprime-review-2026-12/counts.md">The counts.</a></strong> The numbers behind every figure on this page, and <a href="https://github.com/tim-nish/policy-package-trials/blob/main/fprime-review-2026-12/subjects.json">the subject given to each finding</a>.</li>
<li><strong><a href="https://github.com/tim-nish/policy-package-trials/blob/main/fprime-review-2026-12/check/results.md">The check against the code.</a></strong> The verdict on each of the 32 findings, with the lines of F Prime that decide it.</li>
<li><strong><a href="https://github.com/tim-nish/policy-package-trials/tree/main/fprime-review-2026-12/lessons">The lessons.</a></strong> The 43 lessons that a finding names as its basis, 18 from the security package and 25 from the engineering package.</li>
</ul>
<p><strong>14 of the 456 findings concern security vulnerabilities in F Prime's code and are excluded from the published results.</strong> Eight are from the question-only sessions, five from the sessions given the handbook text and one from the sessions given the one line. Each keeps its number and its place in its file, without its text, and each is still counted in every figure here. The two items of the check that cover five of them are excluded in the same way. <a href="https://github.com/tim-nish/policy-package-trials/blob/main/fprime-review-2026-12/README.md#what-is-excluded">The rule and the list</a> are in the folder.</p>
<p>The rest of the two packages and the raw records of the sessions are not published.</p>
