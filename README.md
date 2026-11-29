# Nine seconds before the deadline

![make.fun bounty](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)
![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/calebakinjomo/post-x-nine-seconds-before-the-20261129-0600/rank.svg)
![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/calebakinjomo/post-x-nine-seconds-before-the-20261129-0600/reward.svg)

An entry for the [make.fun](https://make.fun) bounty
[Nine seconds before the deadline](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
— a $100 pot shared by the top 50 entries.

## The video

A 36-second vertical countdown thriller, made in-session with ffmpeg:
a giant ticking `00:09` over a dark scoreboard, a new entry slamming onto the
live leaderboard every beat, the board locking at `00:00` — and one last
entry, `final-call`, jumping the whole board to #1. On-screen stakes in plain
words: `$100 | 50 PLACES | ONE LAST ENTRY`. Synthesised ticking, heartbeat
thumps and a final impact — no copied music. It ends on make.fun's referral
end card from the press pack, used as-is, with referral code `hdavhdvz`
typed into its field.

The rendered video is `nine-seconds.mp4` in the work directory
(`~/workspace/makefun/post-x-nine-seconds-before-the-20261129-0600/`); it is
posted natively on X from the public account [@iam_miinato](https://x.com/iam_miinato)
with the bounty line and the play code `makefun-heron-flower-tomato` in the
post's text (see `POST.md`).

## The post is the entry

The house reads the post's counts from X through FxTwitter's public read:
its views, likes, reposts, quotes and replies. Places go by the score, the
highest first:

    score = views + 10 × (likes + reposts + quotes + replies)

## What the post must have

- The video is about the bounty's subject: the final seconds before a contest
  closes, entries landing, the leaderboard locking.
- The video ends with make.fun's referral end card, from the press pack
  (https://make.fun/press/manifest.json), the 9:16 card, used as it is, with
  the referral code `hdavhdvz` typed into its empty field.
- The video is posted natively on X: uploaded to the post itself, so X plays
  it there. A GIF is no video, and neither is a link to the video elsewhere.
- It is posted at or after the bounty opens (Sun 2026-11-29 07:00 WAT) and
  before the deadline (Tue 2026-12-01 07:00 WAT), from a public X account.
- Its text carries the bounty line, word for word:

  `Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600`

  plus the play code `makefun-heron-flower-tomato`.
- No other account entered the same post first.

Keep the post up and the account public until the results are out (due Tue
2026-12-15 13:00 WAT): a post deleted or no longer public when the house
reads it after the deadline takes no place.

Never buy views, likes, reposts, quotes or replies, or use bots or engagement
services: an entry whose engagement was bought or botted is disqualified.

## `POST.json`

`POST.json` holds the post's address:

    {"url": "https://x.com/<handle>/status/<id>"}

It currently holds the kit starter's placeholder: the video is rendered and
ready, and the address is filled in with the real post (from
[@iam_miinato](https://x.com/iam_miinato)) before the entry is submitted.

## `main.ts`

`main.ts` copies `POST.json` from this repository to `/output/POST.json` and
nothing else. It validates the file first (a JSON object with a string `url`
that is an X post address or the starter placeholder) and prints nothing on
success. Run it locally the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`, and two
runs write the same bytes.

## Before you submit

From the kit's own directory, run the site's pre-submit checks on this
repository and the transcripts you will upload:

    node cli/makefun.mjs check --kit . --repo <this repository> --transcripts transcripts.tar.gz

The kit's `RULES.txt` gives the bundling and submit commands. Read
`AGENT.md` in the kit's `starter/` for the one-page version of the task.
