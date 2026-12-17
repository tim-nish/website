---
title: "How to withdraw a policy from CLAUDE.md without bringing back the mistake it prevented"
slug: withdrawing-a-policy-without-the-mistake-returning
source: articles@5c18b3c30020be3fce8fab18d35bfa89c83e6dea
variant: site
language: en
published: 2026-12-18
generated_by: kogaki@29805fa
---

## A withdrawn policy and a failure that came back

Suppose checkout breaks twice after an upgrade of the payment library. In the discussion that follows, you ask Claude Code to note what happened, and it adds a line to `CLAUDE.md`: "Don't upgrade the payment library past version 4. Version 5 broke checkout twice." From then on the agent leaves the library at version 4.

Months later version 4 gets a security warning. Since the upgrade can no longer wait, you have the line removed. The agent, now free of the instruction, upgrades the library, and checkout breaks a third time.

You withdrew the policy for a good reason, because a security warning outweighs a caution written months earlier. Yet the failure that the policy had prevented came back as soon as the line was gone.

This leaves a question. How do you withdraw a policy without bringing back the mistake it was written to prevent?

## What one line of policy is made of

Under the single sentence that was deleted, three separate things can be told apart.

① a policy
② a judgment
③ a fact

Roughly speaking, ① the policy is what the agent was told: don't upgrade past version 4. ② Behind that instruction sits the judgment, a conclusion about the cause, which here is that version 5 caused the failures. ③ What happened is the fact, and it is that checkout broke twice. They were stacked in that order, so the policy stood on the judgment, since holding the library at version 4 makes sense only if version 5 is to blame, and the judgment stood on the fact, since blaming version 5 has no ground unless checkout really broke. Let's follow what the security warning did to each of them.

The security warning ended the policy. Once version 4 was itself known to be unsafe, staying on it stopped being an option, so the instruction to hold the library there had to go. However, the warning reached only that far. It was a report about version 4, and because a flaw in version 4 says nothing about version 5, the judgment that version 5 caused the failures held exactly as it had before. The fact beneath the judgment had not changed either, since checkout had broken twice and a later warning about a different version could not undo that.

What separated the policy from the other two was what each depended on. The policy depended on version 4 being a safe place to stay, which the warning took away. The judgment and the fact, by contrast, depended only on what had happened to checkout under version 5, and the warning left that untouched. Removing the line took all three, so the agent upgraded with nothing left to tell it that version 5 had already broken checkout twice.

## Removing an instruction and deleting a line

Claude Code already has an answer for an instruction that no longer applies, and the answer is to remove it. Its documentation advises reviewing `CLAUDE.md` periodically so that outdated or conflicting instructions can be taken out. Because the file is plain text that the agent reads at the start of every session, a removal takes effect from the next session on.

In the example this guidance was followed, and it worked as described. Once the line was deleted, the instruction not to upgrade was gone, so the agent upgraded.

The guidance speaks of removing an outdated instruction.

In the example that seemed to be exactly what was done, since the line was outdated and the line was removed.

But what the file holds is a line, and an instruction is only part of what this one says. Here the instruction shares a sentence with the judgment and the fact, so deleting the line throws those away with it.

Removing only the instruction means rewriting the line, and the line gives no help with that, because nothing in it shows which words are the instruction and which are still needed.

## The question to ask instead

So how should the question from the opening, "How do you withdraw a policy without bringing back the mistake it was written to prevent?", be answered?

It cannot be answered as asked, because it approaches the problem from the wrong angle: it treats withdrawing as removing. Once withdrawing means removing, every answer has to be a more careful way of deleting, and in the example the deletion was the very thing that let the mistake return, since the judgment and the fact left the file along with the policy. The question to ask is "What does withdrawing a policy require of you?"

Withdrawing a policy therefore requires one of two things of you, depending on whether the judgment under it still holds: a new policy in its place, or a revised judgment under it. In the example, the first would be to upgrade and fix what breaks checkout, and the second would be to investigate whether version 5 really caused the failures.

Both of these start from what the old policy stood on (the judgment, and the facts under the judgment), so neither can be done unless the judgment and the facts were recorded apart from the policy, where they stay in view when the policy goes.

## A lifecycle that leaves the person one decision

Recording the judgment and the facts apart from the policy is more work than deleting a line. Deleting takes a few seconds, whereas withdrawing a policy in the way just described means finding the judgment under it, checking whether that judgment still holds, and then writing either a new policy or a revised judgment.

At first glance this looks like a cost that the new question has added, since the one-line note asked for none of it. Yet the work was always owed, because what is mistaken is the premise that the note made withdrawing cheap. When the security warning arrived, someone had to ask whether version 5 still broke checkout and what to do if it did, and that obligation existed whether or not anything in the file pointed to it. The one-line note only hid the work. It stayed hidden until checkout broke a third time, and by then it had to be done anyway, with one more failure added to the bill.

In my own work, for example, the clerical part of withdrawing falls to the model, while the deciding stays with me. When I say that a policy no longer holds, the model retrieves the judgment and the facts recorded under that policy, however many months old they are, and it recommends one of the two things withdrawing requires: a new policy in place of the old one, or a second look at the cause. This division is possible because the judgment and the facts were recorded apart from the policy, so finding them again is a lookup the model can carry out even when I have long forgotten what was written.

Applied to the payment library, the model would have shown me "version 5 caused the failures" at the moment I said that the limit at version 4 could no longer stand. Since the security warning ruled out staying on version 4 while that judgment still held, it would also have recommended upgrading and fixing what breaks checkout. I decide.

What solves the problem, then, is the design of the lifecycle that a policy passes through. A lifecycle differs from carefulness in that it does not depend on anyone remembering, months later, why a line was written. A person's attention moves on with each new task and the memory of a discussion fades, whereas a step built into the way policies are kept is present every time a policy ends.

Two features of that design carry the weight. Withdrawing is a step of its own, distinct from deleting, so saying that a policy no longer holds starts a procedure and erases nothing. The finding and the filing fall to the model, because retrieving a judgment recorded months earlier and recording what replaces the policy are clerical tasks that call for no authority. In the payment library example, the limit at version 4 would have ended with the judgment about version 5 in view and a recommendation beside it. All that remained for the person would have been to accept or reject that recommendation.

The work that was always owed is still done under such a design, but most of it no longer lands on the person. It costs the person one decision.

*The prose of this article was written by Claude from statements I wrote and reviewed.*
