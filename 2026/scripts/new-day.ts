// Usage: pnpm new <day>   -> creates "Day DD" with part files, test and empty data files
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { REPO_URL, TOTAL_DAYS, YEAR } from './year';

const n = Number(process.argv[2]);
if (!Number.isInteger(n) || n < 1 || n > TOTAL_DAYS) throw new Error(`Usage: pnpm new <1-${TOTAL_DAYS}>`);

const dd = String(n).padStart(2, '0');
const dir = `Day ${dd}`;
if (existsSync(dir)) throw new Error(`${dir} already exists`);
mkdirSync(dir);

const part = (name: 'partOne' | 'partTwo') => `import { readFile } from '@shared/read-file';

export const ${name} = (input: string): number => {
	const data = readFile(input);

	let result = 0;

	data.forEach(line => {});

	return result;
};
`;

const test = `import { partOne } from './part-one';
import { partTwo } from './part-two';

const example = \`\${__dirname}/test.data.txt\`;

describe('Day ${dd}', () => {
	const expected1 = 0; // TODO: from the puzzle
	test(\`Part 1 should return \${expected1}\`, () => {
		expect(partOne(example)).toBe(expected1);
	});

	const expected2 = 0; // TODO: from the puzzle (revealed after part 1); \`pnpm check\` enables this test
	test.skip(\`Part 2 should return \${expected2}\`, () => {
		expect(partTwo(example)).toBe(expected2);
	});
});
`;

const readme = `# --- Day ${dd}: ---

## [Source](http://adventofcode.com/${YEAR}/day/${n})

| Name | Correctness |
| :--- | :---------- |
| [Part One](${REPO_URL}/blob/main/${YEAR}/Day%20${dd}/part-one.ts) | in progress... |
| [Part Two](${REPO_URL}/blob/main/${YEAR}/Day%20${dd}/part-two.ts) | in progress... |
`;

const files: Record<string, string> = {
	'part-one.ts': part('partOne'),
	'part-two.ts': part('partTwo'),
	'index.test.ts': test,
	'README.md': readme,
	'test.data.txt': '',
	'input.data.txt': '',
};
for (const [name, content] of Object.entries(files)) writeFileSync(`${dir}/${name}`, content);
console.log(`Created ${dir}`);
