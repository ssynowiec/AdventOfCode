![Advent Of Code](https://cdn.thenewstack.io/media/2021/12/521cd034-advent-of-code-2021.jpg)

# 🎄 Advent of Code 🎁

> [Advent of Code](https://adventofcode.com/) is an Advent calendar of small programming puzzles for a variety of skill sets and skill levels that can be solved in any programming language you like. People use them as interview prep, company training, university coursework, practice problems, a speed contest, or to challenge each other. [More info](https://adventofcode.com/about)

This repo containing my solutions to Advent of Code since 2022.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=TypeScript&logoColor=FFF)

## Informations

For each edition I create a new folder with name `YYYY`, where YYYY is a specific year.

For each puzzle, there is a directory `YYYY/Day DD`, where DD is number of the day.

Since 2026 reusable helpers (`readFile`, `parseGrid`, `neighbors`, `gcd`/`lcm`, …) live in [`shared/`](https://github.com/ssynowiec/AdventOfCode/tree/main/shared) and are imported as `@shared/<file>`. Earlier years keep their own copies.

<!-- Each puzzle has two levels, inside the folder, there are two files with my solutions, `part-one.js` and `part-two.js` and `test.js` wich testing my solution with example data and prints the results for the production input if test is passed. -->

<!-- In each puzzle I import data from `data.txt` wich includes input data downloaded from `https://adventofcode.com/YYYY/day/D/input` and `test.data.txt` wich are in the content of the task for every day `https://adventofcode.com/YYYY/day/D` -->

## Tooling

Formatting and linting use [Biome](https://biomejs.dev/) from the repo root (years before 2026 are excluded in `biome.json`):

```sh
pnpm install   # in the repo root: installs Biome and enables the pre-commit hook (.githooks/pre-commit)
pnpm format    # format everything in scope
pnpm lint      # check without writing
```

The pre-commit hook formats staged files and blocks the commit on lint errors it cannot fix. Puzzle inputs and example inputs are never committed (see `.gitignore`).

## Progress

| Year                                                             | Status          | Progress   |     |
| :--------------------------------------------------------------- | :-------------- | :--------- | :-- |
| [2022](https://github.com/ssynowiec/AdventOfCode/tree/main/2022) | `not completed` | 9/25 (36%) | ❌  |
| [2023](https://github.com/ssynowiec/AdventOfCode/tree/main/2023) | `not completed` | 9/25 (38%) | ❌  |
| [2024](https://github.com/ssynowiec/AdventOfCode/tree/main/2024) | `not completed` | 7/25 (28%) | ❌  |
| [2025](https://github.com/ssynowiec/AdventOfCode/tree/main/2025) | `in progress`   | 4/12       | 🏗️  |
| [2026](https://github.com/ssynowiec/AdventOfCode/tree/main/2026) | `in progress`   | 0/12       | 🏗️  |
