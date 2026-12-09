---
title: "Why a Claude Code slash command cannot simply show you a table"
slug: why-a-slash-command-cannot-show-a-table
source: articles@cd4057b112db3d19f8d39a33567011e84317a0fd
variant: site
language: en
published: 2026-12-09
generated_by: kogaki@908f5b4
---

## Where the output goes

What is the easiest thing a Claude Code slash command does?

(A slash command here is a command the user has written and runs by typing `/` and its name, which Claude Code's documentation now calls a skill.)

Reading a file, running a script, fetching information from a server…

To most people, one thing looks easier than all of these: showing a table on the screen exactly as built.

They have learned this from the shell.

In a shell, what a command prints appears on the screen exactly as printed. Type `echo hello`, and the screen says `hello`.

This experience of the shell is why showing a table looks like the easiest thing of all.

For example, consider a slash command that, partway through a task, builds a small multiplication table.

The command takes each number from 1 to 3 and multiplies it by each number from 1 to 3. 1 × 1 is 1, 2 × 3 is 6, 3 × 3 is 9. That makes nine answers in all, and the command lays the nine answers out as a table:

```
    1  2  3
1   1  2  3
2   2  4  6
3   3  6  9
```

Now the command has one thing left to do with this table: show it to the user on the screen, exactly as built.

Nothing about the table is difficult. The arithmetic is the kind a child learns, and the table is small enough to take in at a glance. In a shell, a command that had built this table would print it, and the user would be looking at it.

The real slash command is very much like this one: it, too, is partway through a task. It does not multiply. It fetches information from a server, and the answers it gets back are not ones a child could work out. But it does with them what the multiplication command did with its nine answers: it lays them out as a table, each answer in its place.

And then it stands exactly where the multiplication command stood. The table is built. The task is not finished. The command has one thing left to do with the table before it goes on: show it to the user on the Claude Code screen, exactly as built.

"Exactly as built" means every row and every column the command laid out, with each piece of information where the command put it. A summary of what the server said does not count, and neither does a table with one row left out. The user should see on the Claude Code screen the same table the command made.

The multiplication command needed only to show three rows of arithmetic. The real command needs only to show what it fetched. The table is different, but what is asked of the command is the same.

So the real command does what any command would do in a shell. The script it runs prints the table.

There, that would be the end of it. What the script printed would appear on the screen exactly as printed, and the user would be looking at the table.

Seen from the user's chair, Claude Code and the shell could hardly be more alike. A command is typed, a script runs, the script prints.

But the two are not the same, and here the old experience stops being a guide.

Because in Claude Code, unlike in a shell, what a slash command's script prints does not go to the screen. It goes to the model.

Then how much of the table does the user see?

First, consider what the script's printing leaves on the Claude Code screen. It does leave something: Claude Code records that the script ran and keeps what the script printed beneath that record, but it keeps it collapsed, so that the user sees a line saying that a shell command was run, with what the script printed folded out of sight.

A user who presses Ctrl+O can unfold it, but the user expected to see the table the way a shell would show it, so a table they have to go and unfold has not been shown.

Next, consider where the table does exist in full. The model has it, because every row the script printed went to the model, each answer in its place. Since the text the user reads on the screen is the text the model writes, the user sees the whole table only if the model writes it out again: three rows, three columns, nine answers, copied from what it received.

And the model may not do that.

The model was handed the table partway through a task, so it may treat the table as something to use and move on. For example, it may tell the user that "the table runs from 1 to 9" and go straight to the next step. It may write out the rows it judges important and drop the third, or it may say nothing about the table at all. Each of these is a reasonable thing for a reader of the table to do, and each leaves the user without the table the command made.

In other words, printing was the whole of the showing in a shell, whereas in Claude Code it only delivers the table to the model, and whether the user then sees it in full depends on what the model chooses to write.

So what, exactly, is on the Claude Code screen?

The answer is two kinds of output. Everything on the screen that comes back from a slash command belongs to one kind or the other, and the two are not the same thing.

The first kind is the tool result. A tool result is what the script printed. When the script of a slash command prints something, Claude Code hands it to the model as a tool result, and it is the tool result that stays on the screen as a fold.

The second kind is the assistant message. An assistant message is the text the model writes. Whatever the model says to the user is an assistant message, whether that is an answer, a summary, or a remark that the task is going on.

These names may be unfamiliar. A user can work in Claude Code for a long time without ever hearing them, because on the screen the two kinds of output sit one after the other, and nothing forces the user to tell them apart. But the line they draw is the one the table has to cross.

Think of the multiplication table once more. When the script printed its three rows, three columns and nine answers, that was a tool result. The fold the user was left looking at is that tool result, collapsed. If the model writes the table out again, with each answer in its place, that table is an assistant message.

So the table can be on the screen in two places. It is in the tool result because the script printed it. It is in the assistant message only if the model wrote it there.

I made this mistake myself.

In the summer of 2026, a command I had written was supposed to put a status screen in front of me for a final check. The status screen was that command's table: the script built it partway through the task, and the one duty left was to show it to me exactly as built.

The command did not manage it, and it failed in one of two ways.

In the first, the model retyped the screen in an assistant message, and its format came out broken. The screen had reached me as the second kind of output, so its lines were the model's lines and no longer stood where the script had put them.

To stop this, I forbade retyping, which produced the second failure: the screen stayed in the tool result, collapsed under the line "Ran 1 shell command", while the model wrote that the screen was above. Above it was, in a sense, though folded away where only unfolding would reach it.

What matters here is that each fix for one failure brought back the other. Allowing the retyping again restored the broken format, and the next ban sent the screen back under its fold.

Then why did I go on trading one failure for the other?

The answer is that I was still thinking as a shell user. I believed a rendering bug was hiding the screen, since in a shell what is printed is simply on the screen, so I kept looking for whatever was blocking it.

There was no bug to find.

In other words, the two failures were the two kinds of output, each behaving as it always does. What goes into a tool result is easy to control and the user does not see it, while the assistant message is what the user sees and is very difficult to control.

Take the tool result first. A script decides every character it prints, so the status screen went into the tool result exactly as built. That exactness is spent out of sight, because the tool result stays on the screen only collapsed, under a line such as "Ran 1 shell command".

The assistant message is the reverse case. It lies open on the screen with nothing to unfold, which makes it the only place where a table is truly in front of the user, yet its lines are written by the model, and a command can only ask the model for them. An instruction to retype the table exactly is still a request, which the model may follow closely or loosely, so the format that was certain inside the tool result becomes a matter of chance at the very moment it becomes visible.

Seen this way, the two fixes tried at the time were one choice made in both directions. Banning the retyping kept the screen in the kind that can be controlled and so left it under the fold, while allowing the retyping moved the screen into the kind that can be seen and so gave up its format.

Control lies on one side of the division and the user's eyes on the other. A shell asks no one to choose between them, because its single kind of output is both exact and in view, whereas Claude Code has split those two properties between two kinds of output, and a command that must show a table exactly as built needs both at once.

## What the model cannot read back

A command also has a second place to put its table, which is a file, and most of what a slash command produces in the course of a task (a fetched list, a status report, a grid of nine products) could be written there instead of being printed. Printing asks of the command only the line that prints, and it leaves the user looking where they are already looking.

Against that, the file adds work at both ends, since the command must take one more step to write the table out and the user must take one more to open what was written. This is easy to picture with the multiplication table: the nine answers are ready and the user is waiting in front of the Claude Code screen, yet the command sends them to a path on disk that the user then has to go and open. Set beside showing the table on the screen, writing it to a file inevitably looks like the long way round.

Seen from the model's side, though, the picture changes. When the command prints the multiplication table, the model receives the nine answers as text, and nothing tells it that the screen has folded them under a single line.

The model may then write the table out again, but the characters leave it and nothing comes back to show whether the columns still stand in line.

If the Claude Code screen is a page, the model is someone dictating a letter over the telephone.

To know whether a letter came out as dictated, a person has to look at the page, and because the model is never shown the screen, it cannot verify what is on it.

A file is different.

Unlike the screen, a path on disk is a place the model can go back to, because the tools that let it write there also let it read from there.

Suppose the multiplication table has gone into a file instead of onto the screen. How can the model know that the nine answers arrived as the command built them?

It reads back the file it has just written. The contents return to it as the characters the file really holds, with every row and column where the disk has them, so the model can verify that the file holds the table exactly as built.

I tried the file myself. In August 2026 the command described earlier, the one that was supposed to put a status screen in front of me for a final check, stopped printing that screen and wrote it to a file instead, under a fixed name and overwritten on every run, so that there was one path to open and it held the latest screen.

As a way of keeping the screen intact, the arrangement left nothing to complain about. Whenever I opened the file, it held the status screen exactly as built, with every line where the command had put it and none of the damage that retyping had done.

Even so, by September I had dropped it. The file settled whether the screen survived, but it left something wanting in where the screen ended up, because the final check came in the middle of a task, when I was sitting in front of the Claude Code screen. Opening a file took me away from that screen, and that screen was where I wanted the result.

**In other words, what the model writes to a file it can verify, and the user is not looking there, while the screen is where the user is looking and the model cannot verify it.** Each place offers what the other lacks.

Take the multiplication table once more. Sent to a file, the nine answers can be read back and checked row by row, but the check happens on a path the user has no reason to open in the middle of a task. Sent to the screen, the same nine answers land directly under the user's eyes, yet nothing returns to the model to say whether the columns still stand in line.

The command is the same in both cases, and so is the table. Only the destination changes, and with it changes which of the two, the model or the user, is able to see what arrived.

## Easy for the user, hard for the model

What makes a piece of output easy for a Claude Code slash command to deliver?

The size of the table, the length of the script, the number of steps the user has to take: all of these count for something.

Yet the answer that matters most is the place where the output has to end up.

A user who sits in front of Claude Code sees a screen, and a shell has taught them that whatever a command prints is simply there on it. Seen from that seat, showing a table exactly as built looks like the smallest request a command could receive, and writing the table to a file looks like the long way round.

What seems easy to the user, however, is not necessarily easy for the model. A tool result is easy to control but the user does not see it, and a file can be read back and verified but the user is not looking there. That leaves the screen, which in Claude Code is the one place where output is both very difficult to control and impossible for the model to verify.

It is also the place that looks easiest.

*The prose of this article was written by Claude from statements I wrote and reviewed.*
