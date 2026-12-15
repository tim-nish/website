---
title: "My coding agent made 200 tool calls and committed nothing. Every step was reasonable."
slug: 200-tool-calls-and-no-commit
source: articles@33bcb631ed593ae96b8b37a725d1e6f3520fba6f
variant: site
language: en
published: 2026-12-16
generated_by: kogaki@29805fa
---

## How to keep an agent's work from going wrong while nobody is watching

An AI agent that writes code can also run commands on its own. It can run the tests for the code it has just changed, install a package that the code needs, and delete files it judges to be in the way. Because these are the same actions a programmer takes at a keyboard between one edit and the next, an agent that takes them can carry a task forward for a long time without anyone's help.

What, then, does a person take on by leaving such an agent to work alone? The answer is a decision that has to be made before walking away. Since the agent will go on running commands whether or not anyone is reading along, whoever leaves it has to decide how to keep its work from going wrong while nobody is watching.

The obvious answer is to restrict the agent, and the restriction takes two forms. One is a list of the commands it may run. Because an agent can affect a machine only through the commands it runs, a list that names the permitted ones and leaves every other command refused sets a bound on what any single action can do.

A second form of restriction is needed because the list judges each command by itself and says nothing about their sum. Even an agent whose every command is permitted can keep working far longer than its task deserves, so a limit is set on how much work it may do before it is stopped.

I had only recently started using Claude Code when I built an Agent under those two restrictions. I gave it programming tasks to implement, and while it worked on them I did other work.

## 200 tool calls and no commit

**On one task the Agent made 200 tool calls and committed nothing.** A tool call is one action the Agent takes through its tools, and three kinds of action account for most of them:

- **Reading a file** The Agent asks for the contents of a file and receives them as text.
- **Editing a file** A stretch of text in a file is replaced with new text that the Agent supplies.
- **Running a command** A command goes to the shell, and its output comes back to the Agent.

That may sound abstract, so take a small task as an example: correcting the wording of one error message. The Agent reads the file that holds the message, edits the line, runs the tests and then runs the command that commits the change. Each of those steps is one tool call, so the whole task takes four or five. Since the Agent can act only through its tools, the number of tool calls is a fair measure of how much it did.

A commit, on the other hand, measures what the work produced. It is the step that records the changed files in the repository's history, and until it happens the changes are only edits sitting in a working directory, which is why a task that goes well ends with at least one.

Seen this way, the two numbers describe one run from opposite ends. Two hundred tool calls is forty or fifty times the activity of the small task above, and yet the repository's history had nothing new in it when the run ended.

"To err is human."

Just as the proverb suggests, the mistake in this task was an ordinary one: the commands that ran the Agent's tests had been left off its list, a small oversight of the kind anyone makes.

An interactive Claude Code session lives with such oversights every day and hardly notices them. Had this one happened there, the refused command would have appeared on my screen as a question, and I would have answered it in seconds.

Yet nobody would call the oversight a small one here, because no question followed it. Each of those commands was simply refused.

The Agent saw every refusal, because each one came back to it as the result of the command it had just tried.

Yet it did not stop.

It went on editing three files, 65 edits in all, and could not launch its tests for any of them.

In a run like that, where would a commit come from?

It would come after a passing test, and since the Agent never had one, it never reached the point of committing, which is how 200 tool calls produced no commit.

## Why the Agent did not stop

What matters in this story is who stands on the other side of the agent while it works. In short, it is a question of whether the agent has a user it can ask.

Compare the two settings in which Claude Code can run. The program is the same in both, but in a terminal a person sits on the other side, whereas in this run there was only a script.

In a terminal I read what Claude Code writes as it writes it, so when it asks me something the question reaches someone who can answer, and once I have answered, the work continues. A question costs the work a few seconds and nothing more.

The Agent, by contrast, had no user it could ask. A script had started it, handed it one written instruction and then waited for it to finish, and since waiting was all the script did, it could neither be asked anything nor decide anything. Whatever the Agent might have wanted to ask, there was nobody to hear the question.

With a script that only waits, nothing an agent writes along the way is read before the end. The only way the Agent could report a problem, then, was to end its whole run.

If the run is a train, that report is the emergency brake, and the Agent is a passenger with no other means of saying anything. Pulling the brake does far more than mention a problem, because it stops the whole train, so a passenger reaches for it only once convinced that the journey cannot continue.

Reporting the refused tests therefore required the Agent to judge first that the task could not go on at all.

Yet no refusal of a test command supported that judgment. A refusal said only that this one command was refused (the single line the Agent had just tried to run), and it was silent about every other command. Another way of launching the same tests might well be permitted, since a test suite can usually be started by more than one command. In addition, editing still worked, so each change the Agent made to its three files went through without complaint.

What marked the Agent's position was that one part of the work was blocked while the rest stayed open. After each refusal, then, trying another way or making the next edit was a reasonable step.

After every refused test command, the Agent either tried another way of launching the tests or made the next edit. What matters here is that the Agent was careless at none of those steps. It saw each refusal, weighed it for what it was (one command turned away while the rest of the work stayed open), and chose a step that this evidence supported.

Decisions of this kind are called locally rational. A locally rational decision is one that is reasonable given what the one deciding can see at that step, whatever the steps before and after it may add up to. Each of the Agent's decisions met that description, since at every step the Agent could see a single refusal and an editor that still worked, and going on was the sensible answer to exactly that view.

The task as a whole, however, is judged by what the steps produced together, and by that measure the same decisions were irrational. The run ended with 65 edits that no test had checked, and because the Agent committed only after a passing test, nothing was committed. Had any single step been a mistake, the outcome would be easy to explain, but here every step was sound and the outcome was still one that nobody judging the whole task would have chosen.

This is the general point the story carries. Local rationality can produce global irrationality.

## Stopping the Agent was not enough

What this failure called for was a tripwire. Because every step the Agent took was reasonable given what it could see at that step, the Agent was never going to notice from inside that its steps had stopped adding up, so the check had to come from outside its chain of decisions.

A tripwire is something that halts the Agent's work on a sign of trouble and puts it before someone who can judge the whole task. The sign itself can be crude, since the tripwire only has to stop the work and leaves the judging to that someone.

Consider the task above with a tripwire set on refused commands. The first refused test command would have halted the Agent, and whoever was shown the halted work would have seen that the tests could not be launched, long before the 65th edit. A refusal that told the Agent only that one command was refused would have told a person looking at the whole task that the list was missing something.

Did the script that ran the Agent have such a tripwire?

It did. The limit on how much work the Agent might do had become exactly this kind of tripwire: when the Agent reached its limit, the script paused it and asked me whether it should continue. The sign was crude, as a tripwire's sign is allowed to be, and the halt put the work before a person, as a tripwire's halt is meant to.

Yet this is the same task that ended with 200 tool calls and no commit. The script's question told me that the Agent had used up its limit and asked whether to raise it. It did not mention that the Agent's test commands had been refused, or that nothing had been committed. I took the Agent for a busy one on a large task and said yes. The Agent went on until it reached the limit again, and when the script asked me a second time I gave the same answer.

So the tripwire fired twice, and each time it reached someone with the authority to stop the work. Why, then, did it change nothing?

Both times, the tripwire delivered what a tripwire promises: the work stopped, and a person with the authority to end it was asked.

So what the Agent lacked was not a halt. It lacked a user who knew the work.

Between the Agent and me stood the script, and the script passed on only what it had been built to measure: how much of the limit had been used. Judging whether the work as a whole still makes sense takes someone who has followed the work. A person who sees only that figure has nothing on which to refuse and so says yes.

In an interactive session nothing stands in between. I read what the agent writes as it writes it and answer what it asks, so when a question reaches me I already know what has been tried, what was refused and what has been saved.

That reading and answering looks like a string of small interruptions, which makes it easy to believe that the user's part is merely to grant permissions. Yet each of those interruptions is also a moment at which someone who has followed the work looks at all of it, so the judgment of the whole is made again and again without ever being named as a task. When the user is taken away, that judgment comes only as often as a halt happens to reach a person, and the longer a task runs, the more locally rational decisions pile up between one judgment and the next.

And they pile up quietly.

*The prose of this article was written by Claude from statements I wrote and reviewed.*
