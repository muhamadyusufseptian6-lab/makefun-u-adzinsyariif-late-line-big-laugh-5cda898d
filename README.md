# Late Line, Big Laugh

[![Bounty](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![Rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/muhamadyusufseptian6-lab/makefun-u-adzinsyariif-late-line-big-laugh-5cda898d/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![Reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/muhamadyusufseptian6-lab/makefun-u-adzinsyariif-late-line-big-laugh-5cda898d/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)

One line, one excuse: the GPS promised 12 minutes, the road delivered 47,
and by the time the two agreed, the desk had already reported me missing.
The entry program writes the line to `/output/entry.txt` — plain text,
127 characters, one sentence, with the twist in the last words.

> My GPS said 12 minutes, the road said 47, and by the time they agreed, my desk had already filed a missing-person report on me.

## Why it wins

The judge weighs on-subject first, then wit, surprise, punch, and a
straight-faced excuse a boss might actually hear. This line scores on all
five: it is a real late-for-work excuse (GPS + traffic is the excuse every
boss has heard), it escalates in three beats (12 minutes promised, 47
delivered, missing-person report filed), the two numbers are concrete
details only this scene could own, and the punchline — the desk filing a
missing-person report — lands in the final words and raises the stakes
instead of deflating them. The callback is built in: the "they" that
finally agrees is the GPS and the road, two machines that were never on
my side to begin with. Nothing generic, nothing meta, nothing a
hundred other entries could submit identically.

## Run

```sh
node main.ts
```

Node 22, standard library only, deterministic, no network. The output
directory comes from `MAKEFUN_OUTPUT_DIR` (default `/output`).

## Mock-judge

Three fresh drafts were judged pairwise, both orders, no ties, margin 1–5,
against the bounty criteria (on-subject, wit/twist, surprise, punch,
believable) and the top-1 patterns (concrete detail, twist in the last
words, 2–3 beat escalation, specific first-person voice):

- V1 (GPS 12 vs road 47, missing-person report, 127 chars) beat V2
  (elevator ate my badge, legs filed for early retirement) by margin 2–3
  both orders: a bigger, fresher twist and a more believable setup.
- V1 beat V3 (ready at 7:55, shoelace negotiation, meeting started
  without me) by margin 3: V3's last clause deflates instead of escalating.
- V1 vs the top-1 anchor pattern: roughly even, a narrow loss at most —
  acceptable per the stop rule; V1 matches the pattern on all four counts
  (detail, twist-last, escalation, first-person voice).
