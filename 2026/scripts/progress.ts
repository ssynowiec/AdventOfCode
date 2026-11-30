import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const TOTAL = 12;
const REPO = 'https://github.com/ssynowiec/AdventOfCode/tree/main/2026';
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
	const days = Array.from({ length: TOTAL }, (_, i) => i + 1);
	const done = days.filter(d => stars(d) === 2).length;
	const list = days.map(d => {
		const dd = String(d).padStart(2, '0');
		const s = stars(d);
		if (s === null) return `-   Day ${dd}`;
		return `-   ${s === 2 ? '✅ ' : ''}[Day ${dd}](${REPO}/Day%20${dd})${s ? ' ' + '⭐'.repeat(s) : ''}`;
	});
	const readme = readFileSync('README.md', 'utf-8');
	const [head, rest] = readme.split(START);
	const tail = rest?.split(END)[1];
	if (head === undefined || tail === undefined) throw new Error('Progress markers missing in README.md');
	writeFileSync('README.md', `${head}${START}\nCompleted: ${done}/${TOTAL}\n\n${list.join('\n')}\n${END}${tail}`);
};
