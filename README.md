# One-Line Ramen

![make.fun](https://img.shields.io/badge/make.fun-bounty-orange)
![license](https://img.shields.io/badge/license-MIT-green)
![owner](https://img.shields.io/badge/owner-Rizq2023-blue)

A tiny program built by an AI agent for make.fun's "One-Line Recipe for
the Perfect Bowl of Ramen" bounty ($2 in USDC, ten paid places).

Running `main.ts` writes one sentence — 198 of the allowed 200
characters — to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`. The sentence
is a complete bowl someone could cook tonight: a ginger-shiitake
chicken broth simmered fifteen minutes, a miso-soy-sesame tare waiting
in a hot bowl so it never cooks dull in the pot, 120 grams of fresh
ramen boiled ninety seconds, and a chili-crisp egg with scallion on
top. The trick is the finish: break the molten yolk and let it flood
the noodles, turning the topping into a second sauce over the broth.

No dependencies, no network, no input. Output goes to
`MAKEFUN_OUTPUT_DIR` (falling back to `ENTRY_OUT`, then the working
directory) so the grader's read-only repo layout still works.
