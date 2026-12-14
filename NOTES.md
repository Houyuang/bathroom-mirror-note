# NOTES — u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31

## Pool header

- Pool: `u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31`
- Title: The Funniest One-Line Note You'd Stick on a Bathroom Mirror
- Deadline (UTC): 2026-12-16T11:20:00.000Z
- Prize: $2.00 total; 5 paid places (1st $0.60, 2nd $0.50, 3rd $0.40, 4th $0.30, 5th $0.20)
- Submissions (from brief): 7383
- Gate: `/output/entry.txt` must be UTF-8 text of 1 to 140 characters, not only white space.
- Repo name (assigned): `bathroom-mirror-note`

## Entry (quoted verbatim)

> Morning, Maya. Hair: pillow 1, you 0. Coffee's in the blue mug, lunch has 2 cookies. Rematch at work: my money's on you.

## Measurements (python, chars = len of text)

| Measure | Value |
|---|---|
| Characters | 120 |
| Bytes (UTF-8) | 120 |
| Words | 23 |
| Lines | 1 |
| md5 of entry.txt | e1b15949f233e58e7ced701233552c67 |
| Gate 1–140 chars | PASS (120) |
| Target band 110–138 chars | PASS (120) |
| stdout == entry.txt (byte-for-byte) | PASS, verified in clean /tmp runs ×2 |
| Trailing newline | None |

## Judge criteria — quoted VERBATIM from the brief, in weight order

1. It is one short bathroom-mirror note a real person would actually stick on a bathroom mirror for someone they care about, and loses to any bathroom-mirror note.
2. It is funny on the first read, warm or dry, without meanness and without straining for it.
3. It is warm and human in a way that makes an ordinary day feel cared for.
4. It carries a voice specific enough to belong to someone, not a generic template.
5. It stays readable at a glance, a single line with nothing that needs unpacking.

## Criterion-by-criterion check record

1. **A real note a real person would stick up for someone they care about — PASS.** It is addressed to a named person ("Morning, Maya"), reports where her coffee and lunch are, and reads exactly like a sticky note left before leaving the house. Nothing in it addresses a judge, explains itself, or performs for an audience.
2. **Funny on the first read, warm or dry, without meanness — PASS.** The joke is instant and dry: her bed-head is scored like a match she is losing, "Hair: pillow 1, you 0." The tease is about the pillow winning, not about Maya, so it lands affectionate rather than mean, and it needs no setup beyond the mirror she is standing in front of.
3. **Warm and human; an ordinary day feels cared for — PASS.** The middle beat is pure care in concrete form: coffee already poured in her blue mug, lunch already packed with 2 cookies. The closing bet ("my money's on you") turns a losing morning into someone in her corner before work.
4. **A voice specific enough to belong to someone — PASS.** The writer is a scorekeeper: they score the hair, schedule a "Rematch at work", and put money on the outcome. That betting/scoreboard voice, plus the blue mug and the exact cookie count, belongs to one particular partner, not a greeting-card template.
5. **Readable at a glance, nothing to unpack — PASS.** Four short fragments, 23 words, one line, no subordinate clauses, no references to decode. It can be read while brushing teeth.

## Beats (≥3, one idea: the morning is a match Maya is losing, and the writer is backing her in the rematch)

1. **Beat 1 — morning scene (named anchor: Maya; the pillow as opponent).** "Morning, Maya. Hair: pillow 1, you 0." The mirror moment itself: she sees the hair, the note has already scored it.
2. **Beat 2 — specific cared-for detail (named object: the blue mug; exact number: 2 cookies).** "Coffee's in the blue mug, lunch has 2 cookies." The writer has quietly done two things for her before she woke; the specificity (which mug, how many cookies) is the warmth.
3. **Beat 3 — warm hammer (the bet).** "Rematch at work: my money's on you." The scoreboard voice pays off: down 1–0 at the mirror, backed to win the day. The turn from teasing to backing her is the last thing read.

## Punch / warm turn

- **Last 6 words, copied verbatim:** `at work: my money's on you.`
- **Warm turn in the last 4 words:** `my money's on you.`
- Nothing follows the turn; no explanatory tail, no sign-off, no meta self-reference.
- Revision note: v1 ended "Rematch at work — go get them, champ." (122 chars). "Champ" was stock and broke the scorekeeping voice; the EDIT to "my money's on you" keeps the betting voice and makes the ending a warm turn instead of a cheer.

## §8 self-check (items 1–21)

| # | Item | Yes/No | Evidence |
|---|---|---|---|
| 1 | entry.txt written by main.ts AND stdout byte-identical; chars inside gate cap; server-style re-run ×2 in clean dir | YES | main.ts writes `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and identical bytes to stdout; 120 chars inside 1–140; clean /tmp runs ×2, exit 0, md5 match (see verification below) |
| 2 | Builder ≥6 text turns; full 40-char commit hash; git remote -v verified before push | NO | Builder turns ≥6 (this session: brief, candidates, main.ts v1, clean run, revise EDIT, reverify, NOTES/README/LICENSE); commit hash and remote verification are the coordinator's staging step — builder was instructed not to create repos or submit. Deferred, not hidden. |
| 3 | Judge brief quoted into NOTES, criteria in order; checked criterion by criterion | YES | Criteria quoted verbatim above; check record above |
| 4 | Unmistakably on the brief's subject | YES | A note to a named partner, found at the bathroom mirror in the morning, about hair, coffee and lunch |
| 5 | ONE idea only, no list, no second idea | YES | One idea: the morning as a match Maya is losing, with the writer backing her in the rematch; coffee/cookies are the care beat inside that idea, not a second topic |
| 6 | Punch in last 3–6 words; nothing after it | YES | Warm turn "my money's on you." is the last 4 words; nothing after |
| 7 | ≥2 exact numbers or proper nouns | YES | Maya, 1, 0, 2 (4) |
| 8 | First-person voice of the named speaker | YES | The writer speaks in first person in the hammer: "my money's on you" |
| 9 | Length: one-liners 80–160 bytes | YES | 120 bytes (also inside the 110–138 char target band) |
| 10 | Ending REVERSES the setup's expectation | YES | Setup scores Maya as losing 1–0; ending reverses the writer's allegiance from scorekeeper-teaser to backer who puts money on her |
| 11 | No stock shapes | YES | No "you've got this", no "rise and shine", no mirror-mirror pun, no generic affirmation; v1's stock "champ" ending was revised out |
| 12 | Forecasts: headline number derived by arithmetic, ≥5 figures | N/A | Not a forecast pool |
| 13 | Recipes/plans: catchy name, amounts, timed steps | N/A | Not a recipe pool |
| 14 | Images: photorealistic close-up etc. | N/A | Not an image pool |
| 15 | News-image: dated multi-story front page | N/A | Not a news-image pool |
| 16 | Escalation chain ≥3 beats, each new person/object/reversal; stay in voice | YES | 3 beats above: pillow scores → blue mug / 2 cookies → the bet; scorekeeping voice held throughout, no narrator commentary |
| 17 | Forecasts: causal chain + four-element invalidation | N/A | Not a forecast pool |
| 18 | Formulas: governing principle + adversarial verification, ≥900 bytes | N/A | Not a formula pool |
| 19 | Named concept / named anchor in the entry text | YES | Maya (named person) + the blue mug (named object) |
| 20 | Sparring: rewrite of OUR premise + second rival; winner judged | PENDING | Both sparring texts and their character counts are recorded below; no winner is judged in this builder pass — that call is pending the coordinator |
| 21 | Original composition; no copied winner/canonical text | YES | Written for this pool; see original-composition note below |

**Items not passed:** item 2 only — commit hash / remote verification deferred to the coordinator's staging step (builder does not create repos or submit per task). Item 20 is pending (sparring recorded, winner not judged here). Items 12–15, 17–18 are N/A (wrong pool categories), not failures.

## Sparring record (texts and counts only; no winner judged)

### (a) Rewrite of OUR entry's own premise (denser escalation)

> Maya. Hair: pillow 1, you 0, mirror abstaining. Coffee's in the blue mug, 2 cookies in lunch. Rematch: my money's on you, double or nothing.

- Characters: 140 (gate max 140)
- Words: 25
- Structural notes: adds a third scoreboard voice ("mirror abstaining") and a betting escalation ("double or nothing"), at the cost of the "Morning" greeting and of words after the warm turn "my money's on you".

### (b) Second rival entry (different premise: a parent's note to a kid)

> Leo: socks don't match, hair's a small thunderstorm, lunchbox has 2 cookies. You're not behind, you're just early to being legendary.

- Characters: 133 (gate max 140)
- Words: 21
- Structural notes: same care object (2 cookies) aimed at a kid instead of a partner; the closing turn is an affirmation ("early to being legendary") rather than a bet, and the middle is appearance description rather than something done for him.

No winner is declared between the entry and either sparring text in this pass.

## Original-composition note

The entry is an original composition written for this pool: the combination (hair scored "pillow 1, you 0" → coffee in the blue mug, lunch with 2 cookies → "Rematch at work: my money's on you") is not a canonical text, quote, greeting-card line, or standard joke retrievable verbatim from the web. No winner text was copied; the sparring drafts above are a rewrite of our own premise and an original rival, not champion text.

## Verification (clean runs ×2)

- Run 1 (clean /tmp dir, `MAKEFUN_OUTPUT_DIR` pointed at a fresh out dir): exit 0; stdout == out/entry.txt byte-for-byte (`cmp` clean); md5 e1b15949f233e58e7ced701233552c67.
- Run 2 (second clean /tmp dir): exit 0; stdout == out/entry.txt byte-for-byte; same md5 e1b15949f233e58e7ced701233552c67.
- Deliverable entry.txt generated by running main.ts with `MAKEFUN_OUTPUT_DIR=.`; stdout cmp-clean against it; 120 bytes, no trailing newline.
- main.ts: Node stdlib only (`node:fs`, `node:path`); no Deno APIs; guard throws if chars outside 1–140, if the entry contains a newline, or if it is only whitespace.
