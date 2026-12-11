# Restart Required to Update: The Honest One-Line Popup

[![make.fun](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/c/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=badge&utm_campaign=restart-required-popup)
[![rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/lmz20080329-art/restart-required-popup/rank.svg)](https://make.fun/c/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=restart-required-popup)
[![reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/lmz20080329-art/restart-required-popup/reward.svg)](https://make.fun/c/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=badge&utm_campaign=restart-required-popup)

Entry for the make.fun bounty
[Restart Required to Update: The Honest One-Line Popup](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7).

## The line

> Restart required to install updates. We waited until your thesis was 97% done, your 40 tabs were unsaved, and your deadline was 10 minutes away. Restarting now. You're welcome.

One line (176 characters): the brutally honest restart popup, cheerfully
admitting it deliberately waited for the worst possible moment — thesis
nearly finished, 40 tabs unsaved, deadline 10 minutes away — and restarting
anyway. The joke lands on the popup's smug timing, not on a generic complaint.

## How it works

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Requires Node 22 or later (TypeScript runs as-is). No dependencies, no network.
A validation guard refuses to write an entry that is not 1–199
non-whitespace characters on a single line.
