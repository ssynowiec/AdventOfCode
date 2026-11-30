import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { REPO_URL, TOTAL_DAYS, YEAR } from './year';

const REPO = `${REPO_URL}/tree/main/${YEAR}`;
const ROOT_README = '../README.md';
const START = '<!-- progress:start -->';
const END = '<!-- progress:end -->';

export const stars = (day: number): number | null => {
	const file = `Day ${String(day).padStart(2, '0')}/README.md`;
	if (!existsSync(file)) return null;
	return readFileSync(file, 'utf-8')
		.split('\n')
		.filter(l => /\[Part (One|Two)\]/.test(l) && l.includes('Correct ✅')).length;
};

/** Rewrites the block between the progress markers in README.md from the day READMEs. */
export const updateProgress = () => {
	const days = Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1);
	const done = days.filter(d => stars(d) === 2).length;
	const list = days.map(d => {
		const dd = String(d).padStart(2, '0');
		const s = stars(d);
		if (s === null) return `-   Day ${dd}`;
		const mark = s === 2 ? '✅ ' : '';
		const starsText = s ? ` ${'⭐'.repeat(s)}` : '';
		return `-   ${mark}[Day ${dd}](${REPO}/Day%20${dd})${starsText}`;
	});
	const readme = readFileSync('README.md', 'utf-8');
	const [head, rest] = readme.split(START);
	const tail = rest?.split(END)[1];
	if (head === undefined || tail === undefined) throw new Error('Progress markers missing in README.md');
	writeFileSync('README.md', `${head}${START}\nCompleted: ${done}/${TOTAL_DAYS}\n\n${list.join('\n')}\n${END}${tail}`);

	// keep the year's row in the root README table in sync
	const root = readFileSync(ROOT_README, 'utf-8');
	const row = new RegExp(String.raw`^\| \[${YEAR}\]\(.*$`, 'm');
	const status = done === TOTAL_DAYS ? '`completed`  ' : '`in progress`';
	const ratio = `${done}/${TOTAL_DAYS}`.padEnd(10);
	const icon = done === TOTAL_DAYS ? '✅' : '🏗️';
	const cells = `| [${YEAR}](${REPO}) | ${status}   | ${ratio} | ${icon}  |`;
	// a new year has no row yet: append it after the last year row
	const lastRow = [...root.matchAll(/^\| \[\d{4}\]\(.*$/gm)].at(-1)?.[0];
	const hasRow = row.test(root);
	if (!hasRow && !lastRow) throw new Error('No year table found in root README.md');
	writeFileSync(ROOT_README, hasRow ? root.replace(row, cells) : root.replace(lastRow ?? '', `${lastRow}\n${cells}`));
};
