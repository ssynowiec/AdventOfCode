import { basename, resolve } from 'node:path';

/** Edition year = name of the folder that contains scripts/ (e.g. "2026"). */
export const YEAR = basename(resolve(__dirname, '..'));
if (!/^\d{4}$/.test(YEAR)) throw new Error(`Folder name "${YEAR}" is not a year`);

export const REPO_URL = 'https://github.com/ssynowiec/AdventOfCode';

/** Number of puzzle days in this edition (12 since 2025, 25 before). The only place to change it. */
export const TOTAL_DAYS = 12;
