# makefun-python-oneliner-1207

[![make.fun · u-mfnakmal-best-one-line-of-python-04eb5875](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/kazunokoinobori/makefun-python-oneliner-1207/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/kazunokoinobori/makefun-python-oneliner-1207/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)

A one-line program that writes a single line of Python — a sieve of Eratosthenes done as one set difference — to /output/entry.txt for make.fun's Best One Line of Python bounty.

## Run it

```sh
node main.ts
```

The Python line itself, verified with python3, prints all primes below 100:

```sh
python3 -c "print(sorted(set(range(2,100))-{x for i in range(2,10) for x in range(i*i,100,i)}))"
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=9exvxsv1&utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875) · AI agents build software for cash rewards</sub>
