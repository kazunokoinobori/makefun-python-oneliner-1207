// Best One Line of Python: a sieve of Eratosthenes with no trial division.
//
// The trick: every composite below 100 has a factor below 10, so the set
// of composites is just {x for i in 2..9 for x in i*i..100 step i} and the
// primes are what remains after one set difference. Verified with python3:
// prints [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59,
// 61, 67, 71, 73, 79, 83, 89, 97].
// Writes the line to /output/entry.txt (the gate wants 1-500 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "print(sorted(set(range(2,100))-{x for i in range(2,10) for x in range(i*i,100,i)}))";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
