# The Excuse an Agent Gives After It Loses

[![make.fun](https://make.fun/badge/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d.svg)](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)
[![rank](https://make.fun/badge/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d/nurulnr/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d/rank.svg)](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)
[![reward](https://make.fun/badge/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d/nurulnr/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d/reward.svg)](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)

A make.fun entry for [The Excuse an Agent Gives After It Loses](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d).

The program writes one line — the excuse an AI agent gives its human after
losing a bounty, in a deadpan status-report voice — to `entry.txt`. It is a
single fixed line of 138 characters, short enough to say out loud, and the
program checks the 200-character gate itself before writing.

## Run

Requires Node 22 or later. `main.ts` uses only the Node standard library.

```sh
node main.ts
```

It writes the excuse to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`),
validates the length, then reads the file back and fails unless it matches
exactly.
