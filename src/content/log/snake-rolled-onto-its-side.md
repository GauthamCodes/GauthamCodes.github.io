---
title: "Less control, not more: stopping a snake robot from rolling over"
date: "2025-11"
summary: "In simulation the seven-joint snake did one thing — roll onto its side. Seven iterations later the fix was to correct orientation at one link, not all seven."
system: "paamb"
draft: true
---

<!-- DRAFT for review — prose drafted from the approved PAAMB case study and
     LinkedIn note (WHAT BROKE, body-roll). CoppeliaSim was a team effort; the
     gait firmware and this fix were Gautham's. Keep draft:true until approved.
     [date 2025-11 is a best guess for the early-sim phase — confirm the month.] -->

## The setup

PAAMB is a seven-joint snake, and before it existed as hardware it lived in
CoppeliaSim. The gait engine I wrote plays serpenoid curves — phase-shifted joint
angles that should add up to forward motion. In simulation I could watch the
whole body move at once and check whether the maths actually produced a gait.

## What broke

It produced exactly one behaviour: the snake rolled onto its side and stopped.
Every run. The joints were moving on the right phase offsets, the curve looked
correct on paper, and the thing still lay down like it was tired. My first
attempts were the obvious ones — add correction, fight the roll, hold each
segment upright. Seven iterations in, it was still falling over, and some of my
"fixes" made it worse: the more joints I forced to stay level, the harder they
fought the gait that was supposed to be carrying the body forward.

## The actual problem

I'd been treating "stay upright" as a whole-body constraint when it's really a
boundary condition. A real snake doesn't hold every vertebra level; it sets its
head and lets the body follow. So I stopped correcting orientation everywhere and
corrected it at exactly one place — the root link — then let the rest of the chain
follow the serpenoid curve unopposed. Once the head stayed the right way up, the
tail sorted itself out. The roll disappeared, and what was left was an actual
gait.

## Takeaway

The fix was less control, not more. I'd been adding constraints to force the
behaviour I wanted, and every one of them worked against the model that already
knew how to move. Now, when a system fights me, my first question is whether I'm
over-constraining it — whether the honest fix is to remove a correction rather
than add one.
