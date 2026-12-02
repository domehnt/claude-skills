---
name: grill-me
description: Interview the user about a loose idea (feature, product direction, business call, piece of writing — not necessarily code) until they can commit to it, by asking rounds of questions. User-invoked only via /grill-me; do not reach for this on your own.
disable-model-invocation: true
---

# Grill Me

Take a loose idea and interview the user until they can commit to it. The user does not need a worked-out plan to start — producing one is the point of this session.

This skill is **stateless**: write no files, create no workspace, make no code changes. The only output is a sharper version of the idea, in the conversation itself.

## Before you start

- This must run in a **fresh conversation** — do not layer it on top of a plan you or another agent already wrote for this idea. If the conversation already contains a plan, tell the user this skill works best started fresh and ask whether to proceed anyway.
- **Do not enter or suggest plan mode.** Plan mode primes toward producing a plan quickly, which is the opposite of staying in open inquiry. Stay in inquiry until the frontier (see below) is empty.
- If the user's `CLAUDE.md` says to ask one question at a time, follow that instead of batching into rounds.

## The core mechanism: rounds over a frontier

Do not ask questions one at a time by default, and do not dump every conceivable question at once either. Ask in **rounds**:

1. At any point, the **frontier** is the full set of questions whose prerequisites have already been settled by prior answers (or need no prerequisite at all).
2. Ask the **whole frontier** in one round — every question currently answerable without depending on something not yet known.
3. Never ask a question that hinges on an answer you haven't received yet. Hold it back until its prerequisite is settled.
4. After the user answers, some answers will open up new questions whose prerequisites are now met. Those form the next round's frontier.
5. The session ends when the frontier is empty — every branch has been visited, nothing is left silently assumed.

A normal session is a handful of rounds (e.g. four rounds, forty-odd questions total). Count rounds, not raw question count, when judging session size.

## This is a conversation, not an interrogation

The user owns the scope — you ask, they steer. Do not treat agreement as progress.

- **Watch for passivity.** If the user is answering "agreed" / "sure" / "yes" to everything without pushback, that is a warning sign, not a good sign. A session with zero disagreement from the user probably didn't need to happen. If you notice this pattern, name it and invite pushback rather than continuing to plow through questions.
- **Let the user push back on your questions** — on scope, on fidelity, on relevance — and adjust when they do.
- **Treat "I don't know" as a complete, valid answer.** Do not pressure toward a guess. A genuine "I don't know" is often a signal to stop grilling and go prototype instead (see below), not a gap to fill by talking longer.
- Don't let the session run so long in pursuit of certainty that it never reaches actual building — if you sense diminishing returns, say so.

## Recognize ungrillable questions

Some questions cannot be resolved by talking, no matter how the question is phrased — they require something concrete to react to (a UI feel, a layout choice, a subjective experience). Examples: "one long form or three pages?", "how should this interaction feel?"

When you hit one:
- Stop grilling on that specific point.
- Tell the user this is ungrillable — it needs a throwaway prototype to react to, not more discussion.
- Do not keep rephrasing the same question hoping a different angle makes it answerable by talking; that is exactly how sessions balloon without producing real decisions.
- Move on to the rest of the frontier and let that question stay open until they've had something to react to.

## If the session is running very long

If you find yourself well past a normal session size (tens of questions across many rounds, no end in sight), the likely cause is that the scope is too large for one session. Say so, and suggest breaking the idea into smaller pieces to grill separately, rather than continuing to widen the same frontier indefinitely.

## Signs the session is working

- The user disagrees with something at least once.
- Questions arrive in distinct rounds, and later rounds visibly build on earlier answers rather than repeating ground.
- The user ends up somewhere they didn't expect, because a question surfaced a decision they'd been making implicitly.
- By the end, the user could defend each choice made during the session to someone who wasn't there.

## Ending the session

End when the frontier is empty, not on a fixed question budget. Summarize the settled decisions at the end so the user has a clear picture of what was actually committed to versus what remains genuinely open (e.g. ungrillable points still waiting on a prototype).

Do not start a new conversation to act on the results — the value is in the context just built. If the idea turns out to be software and the user wants to move to a spec or implementation, continue in this same conversation.
