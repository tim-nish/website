---
title: "Why CLAUDE.md helps less with every decision you add to it"
slug: claude-md-helps-less-with-every-decision
source: articles@23a7825ef27d51358df374dde3220db43f8c3a38
variant: site
language: en
published: 2026-12-20
generated_by: kogaki@c8a7e15
---

## A bedtime request that two parents answered differently

Every parent who has put a child to bed has heard a request to stay up a little longer.

Tonight the request comes from a child who wants to stay up late because a cousin is staying the night. The answer is slow to come, so the child presses: "But you let me do it last time!" Last time was New Year's Eve, when the child was allowed to stay up. Some weeks before that, the same child had asked to stay up to finish a game and was sent to bed. These two are only the most recent, since over the years the parents have made decisions of this kind many times.

So what do all those earlier decisions say about a cousin staying the night? They say nothing about it, because no decision the parents made before mentions such a night. With no past decision that names tonight's case, each parent reaches for the one that seems nearest: one says yes and points to New Year's Eve, while the other says no and points to the game.

Each parent followed a past decision, so the disagreement lies in the past decisions themselves, which gave two answers. Why do past decisions help less as they pile up?

## The norm behind the decisions goes unrecorded

The "norm" is the part of a decision that nobody hears. The parents made both decisions under one norm they never said aloud: staying up is for an occasion that will not come again soon. New Year's Eve comes once a year, so the child stayed up, whereas the child could go on with the game the next day, so the child was sent to bed.

Where a judgment settles one case, a norm says what holds in every case of a kind. On each of those evenings the parents applied the norm and announced only the result, a yes on one night and a no on the other. A result is also easy to remember because a late night or an early bedtime comes with it, while the norm behind it can be remembered only once someone has put it into words. For this reason the child remembers the judgments and was never told the norm.

For example, a project built with Claude Code is in the same position as the child. Claude Code reads `CLAUDE.md`, which you write, and auto memory, the notes Claude keeps for itself. This is because a judgment is written there on the day it is made, as one more line, while the norm it was made under usually goes unwritten, much as the parents announced a yes or a no and kept the reason to themselves. Even if a norm happens to be recorded, it appears in the file as just another line of the same kind as a judgment.

The lines also pile up. A project that has run for some months holds many of them, each added on the day one case was settled, and because each was written for its own case, a new case resembles several of them at once, the exceptions among them. Nothing says which line governs.

Two lines about a payment provider are a typical case. In one project's `CLAUDE.md` the first of them reads "The admin page does not call the payment provider." and the second reads "The refund script moved into the payments module." Both were made under one norm, that only the payments module talks to the payment provider, and `CLAUDE.md` does not hold it, just as the parents' yes and no were all the child ever heard. Each recorded judgment merely names a specific case, the admin page in one and the refund script in the other, and the norm behind them remains unknown.

## What changes when the norm is recorded apart from the judgments

Imagine for a moment that both parents had shared the norm: staying up is for an occasion that will not come again soon. What would they do on the night the cousin comes to stay? Each parent would ask the same question of the visit, namely whether it is an occasion of that kind. A cousin who lives three streets away and sleeps over every month sends the child to bed, whereas one who has flown in from another country keeps the child up. Whichever it turns out to be, the parents give one answer, because they are both answering one question.

Something else changes as well. New Year's Eve and the unfinished game no longer pull in opposite directions, since each turns out to be that norm applied to a particular night: New Year's Eve comes once a year, and the game could be continued the next day. This is what a judgment is, a norm applied to one case. Because the two judgments apply the same norm, they can be held consistent with one another, however different the nights were.

The same relation holds in a project built with Claude Code. A judgment there may be yours or the model's, and in either case it is a norm applied to one case. Suppose the sentence "only the payments module talks to the payment provider" is recorded apart from the line about the admin page and the line about the refund script. Those two lines then stand as two applications of one norm, so they agree with each other even though they name different cases. What happens when the nightly export arrives? The model asks of it what you would ask, whether this code is the payments module, and because the export is outside that module, the model routes its call through the module, as you would have done.

Recording the norm apart means recording it independently of the judgments, in a place of its own, where it reads as the ground of the judgments made under it and cannot be mistaken for one more of them. How many judgments pile up beneath it matters little, because each of them points back to that one sentence. A new case is then put to the norm, on the ground you yourself would stand on.

The first thing a recorded norm makes possible is comparison between two judgments. Judgments taken by themselves offer little to compare, because each is written in the terms of its own case: an admin page, a refund script, a night in December, an unfinished game. Placing "The admin page does not call the payment provider" beside "The refund script moved into the payments module" shows two sentences about different files, and nothing in either says whether they agree. Read through the norm that only the payments module talks to the payment provider, both turn out to say one thing, since the first keeps a call out of a place where it does not belong and the second moves a call into the place where it does.

What is more, the norm can be held against a judgment that has not been made yet. Suppose that some weeks later a new line is proposed for `CLAUDE.md`: "The admin page may call the payment provider to show the status of a refund." Compared against the norm, the proposal shows its contradiction at once, on the day it is proposed.

When past judgments are all Claude has been given, it treats like cases alike. A new case arrives, Claude looks down the lines of `CLAUDE.md` for the one that resembles it most, and it answers as that line answered. The child at bedtime worked the same way, since a cousin staying the night felt more like New Year's Eve than like an unfinished game, and so "last time" meant the night that had ended in a yes. As a method this is reasonable, and when the new case really is the old one over again, it gives the right answer.

But a new case often resembles more than one line. Resemblance then offers more than one answer, because each line describes its own case and says nothing of why it was decided, which leaves Claude to choose by whichever surface feature happens to weigh more. Whatever it chooses, you are shown only the answer and the line it was matched to, so you cannot tell whether the match was sound.

Given the norm, Claude has no need of a similar case. It can take the export, which no past judgment mentions, and put to it the one sentence that governs: only the payments module talks to the payment provider. The export may therefore stay where it is, provided it asks the payments module for the figures and never calls the provider itself. That answer appears in neither of the two lines, yet it follows from the norm both were made under.

## How I work with recorded norms

My own development work is an example of the norm kept apart from the judgments. Each time I make a judgment on a case, Claude Code writes the judgment as one record and the norm it was made under as another, and because I approve or reject what it wrote, a norm enters the project only after I have read it.

The recorded norms help most in design work with no established pattern. A decision that such design requires resembles no past judgment closely enough to be settled by resemblance. Claude Code can still work on it from the norms: it weighs the decision against several norms at once, and it files issues and revises the points under discussion so that they stay consistent with the existing norms.

Past decisions help less as they pile up because each one settles a single case. A judgment differs from a norm in that it answers the case it was made for and stops there, while a norm holds in every case of a kind. As the judgments multiply, a new case resembles more of them, and since each speaks only for its own case, the pile cannot say which of them governs. Therefore, when the norm is recorded apart from the judgments made under it, you and Claude judge the next case from the norm.

*The prose of this article was written by Claude from statements I wrote and reviewed.*
