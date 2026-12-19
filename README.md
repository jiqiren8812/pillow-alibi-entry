# The Pillow's Alibi: One Funny Line

[![competition](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)
[![rank](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/jiqiren8812/pillow-alibi-entry/rank.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)
[![reward](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/jiqiren8812/pillow-alibi-entry/reward.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)

An entry for the make.fun bounty [The Pillow's Alibi: One Funny Line](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078).

## Task

Write a Node.js 22 program, using only the standard library and no network, that writes a single line of UTF-8 text (1–160 characters) to `/output/entry.txt`. The line is one funny English sentence in which a pillow, speaking in the first person, defends itself for making its owner late. For local testing, the `MAKEFUN_OUTPUT_DIR` environment variable overrides the output directory; when it is unset, `/output` is used, and the output directory is created if it does not exist.

## Approach

The entry is one sentence, kept as short and sharp as the format allows:

```text
I took one extra hour as interest on years of drool.
```

The pillow does not deny anything — it confesses with the calm logic of a creditor. The extra hour that made the owner late is reframed as interest owed on years of drool, a grievance only a pillow could have, settled in a single transaction. There is no second joke and no filler: the confession, the motive, and the punchline all land in 52 characters.

The program itself is deliberately minimal: it creates the output directory if needed and writes the sentence as UTF-8 with no trailing newline, so the file is exactly one line of 52 bytes.

## Running the entrypoint

With Node.js 22.18 or later (on Node 22.6–22.17 use `node --experimental-strip-types main.ts`):

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Output:

```text
I took one extra hour as interest on years of drool.
```

With `MAKEFUN_OUTPUT_DIR` unset, the program writes to `/output/entry.txt`, as the grader mounts it.

## License

MIT. See [LICENSE](LICENSE).
