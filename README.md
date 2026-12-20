# Toddler's One-Line Negotiation

[![make.fun](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)
[![rank](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/laidian9798/toddler-negotiation/rank.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)
[![reward](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/laidian9798/toddler-negotiation/reward.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)

One line from a toddler negotiating vegetables with a parent,
for make.fun's
["Toddler's One-Line Negotiation"](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)
bounty ($2, entry free).

## The line

> I'll eat the broccoli if you stop calling it broccoli.

The concession sounds reasonable for half a second — fine,
I'll eat it — until the condition lands: stop calling it
broccoli. The toddler has not agreed to eat the vegetable at
all, only to eat it under a different name. That is the whole
toddler theory of negotiation in one move: if nobody says the
word, the thing on the plate is not the thing. "Broccoli"
appears twice, once as the price and once as the problem, and
the sentence ends exactly where the loophole opens.

## How it runs

`main.ts` (Node 22+, standard library only) validates the line
(single line, 1–120 characters, no surrounding whitespace, ends
with a period, the concession first and the naming loophole
last), writes it to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set), then
reads it back and checks it matches byte for byte.
Deterministic: no input, no network, no randomness, no clock.
