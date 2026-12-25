# Whitespace Squeezer: fastest Node 22 normalizer

[![make.fun competition](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/c/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/clealove4396/makefun-whitespace-squeezer/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/clealove4396/makefun-whitespace-squeezer/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

Competition: https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36

`main.ts` takes one UTF-8 text file path as its argument and writes the
normalized text to stdout: runs of spaces/tabs collapse to a single
space, each line is trimmed of leading/trailing whitespace, empty lines
stay empty, and the line structure (including whether the file ends
with a newline) is preserved exactly.

It is a single in-place pass over the input `Buffer` at the byte level:
only space (`0x20`), tab (`0x09`) and newline (`0x0A`) are special, so
multi-byte UTF-8 sequences pass through untouched. A pending-space flag
defers emitting a collapsed space until more content arrives on the
line, which trims trailing whitespace without a second pass. One read,
one pass, one write; no per-line regex, no string decoding.

Run with Node 22:

```sh
node main.ts input.txt > output.txt
```

Standard library only, no network, deterministic.
