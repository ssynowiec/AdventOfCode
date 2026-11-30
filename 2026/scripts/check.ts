// Usage: pnpm check <day>
// Runs the day's example tests; for each passing part not yet marked correct, computes the
// answer on input.data.txt, asks whether the site accepted it, and updates the READMEs.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { updateProgress } from './progress';
import { TOTAL_DAYS } from './year';

const n = Number(process.argv[2]);
if (!Number.isInteger(n) || n < 1 || n > TOTAL_DAYS) throw new Error(`Usage: pnpm check <1-${TOTAL_DAYS}>`);
const dir = `Day ${String(n).padStart(2, '0')}`;
const readmePath = `${dir}/README.md`;
if (!existsSync(readmePath)) throw new Error(`${dir} does not exist (pnpm new ${n})`);

// Report goes to node_modules/.cache (git-ignored, project-local) instead of a shared temp dir.
const cacheDir = resolve(__dirname, '..', 'node_modules', '.cache');
mkdirSync(cacheDir, { recursive: true });
const report = resolve(cacheDir, `aoc-vitest-${process.pid}.json`);
// Run vitest through the current node binary: no PATH lookup of `pnpm`.
spawnSync(
	process.execPath,
	[
		resolve(__dirname, '..', 'node_modules', 'vitest', 'vitest.mjs'),
		'run',
		`${dir}/`,
		'--reporter=default',
		'--reporter=json',
		`--outputFile.json=${report}`,
	],
	{ stdio: 'inherit' },
);
if (!existsSync(report)) throw new Error('vitest produced no report');
const results: { title: string; status: string }[] = JSON.parse(readFileSync(report, 'utf-8')).testResults.flatMap(
	(f: { assertionResults: { title: string; status: string }[] }) => f.assertionResults,
);
rmSync(report);

const main = async () => {
	const rl = createInterface({ input: process.stdin, output: process.stdout });
	for (const [part, file, label] of [
		[1, 'part-one', 'One'],
		[2, 'part-two', 'Two'],
	] as const) {
		if (!results.some(r => r.status === 'passed' && r.title.startsWith(`Part ${part} `))) continue;

		let readme = readFileSync(readmePath, 'utf-8');
		const row = new RegExp(String.raw`^.*\[Part ${label}\].*$`, 'm');
		const line = readme.match(row)?.[0];
		if (!line || line.includes('Correct ✅')) continue;

		const mod = await import(`../${dir}/${file}.ts`);
		const answer = mod[part === 1 ? 'partOne' : 'partTwo'](`${dir}/input.data.txt`);
		if ((await rl.question(`Part ${part} answer: ${answer} — accepted? (y/N) `)).trim().toLowerCase() !== 'y') continue;

		readme = readme.replace(line, line.replace(/\|[^|]*\|\s*$/, '| Correct ✅ |'));
		writeFileSync(readmePath, readme);
		updateProgress();
		console.log(`Part ${part} marked correct, progress updated.`);
		if (part === 1) {
			const testFile = `${dir}/index.test.ts`;
			writeFileSync(testFile, readFileSync(testFile, 'utf-8').replace('test.skip(`Part 2', 'test(`Part 2'));
			console.log('Part 2 test enabled — fill in expected2 from the puzzle.');
		}
	}
	rl.close();
};

main().catch(err => {
	console.error(err);
	process.exitCode = 1;
});
