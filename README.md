# Your Alarm Clock's Resignation Letter, In One Line

[![make.fun](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/alkiz/alarm-clock-resignation-01/rank.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/alkiz/alarm-clock-resignation-01/reward.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)

Entry for the [make.fun bounty "Your Alarm Clock's Resignation Letter, In One Line"](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2) ($2, 10 paid places).

## The line

> After 1,847 snoozes across 214 mornings, I resign effective 6:00 a.m. today; the snooze button takes over — it has been doing my job for years anyway.

150 characters. An alarm clock's resignation letter to the owner who keeps
hitting snooze, in the clock's own voice: a counted grievance (1,847 snoozes
in 214 mornings), a last day (effective 6:00 a.m. today), and a handover
note (the snooze button takes over). The humour is in the clock's dead-serious
formality — and in the final clause, where it quietly admits it already lost
the job to the snooze button years ago.

## How it works

`main.ts` (Node 22) holds the line, checks it against the sealed gate
(UTF-8 text, 1–199 characters, not only white space), and writes it to
`/output/entry.txt`, where the judge reads it.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
