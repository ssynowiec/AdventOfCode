# _Advent of Code_ 2026

> Solutions of [Advent of Code 2026](http://adventofcode.com/2026/) puzzles

<!-- progress:start -->
Completed: 1/12

-   ✅ [Day 01](https://github.com/ssynowiec/AdventOfCode/tree/main/2026/Day%2001) ⭐⭐
-   [Day 02](https://github.com/ssynowiec/AdventOfCode/tree/main/2026/Day%2002) ⭐
-   Day 03
-   Day 04
-   Day 05
-   Day 06
-   Day 07
-   Day 08
-   Day 09
-   Day 10
-   Day 11
-   Day 12
<!-- progress:end -->

## Usage

```sh
pnpm install
pnpm new 1        # scaffold "Day 01"
pnpm check 1      # run Day 01 example tests; on pass, ask if the answer was accepted and update READMEs
pnpm test         # run all tests
pnpm test:watch
pnpm typecheck
```

Shared helpers (`readFile`, `parseGrid`, `neighbors`, `gcd`/`lcm`, `sum`, …) live in [`../shared`](../shared) and are imported as `@shared/<file>`. A new year only needs the `@shared` alias from `tsconfig.json` and `vitest.config.mts` copied over.

Puzzle inputs (`input.data.txt`) are git-ignored.
