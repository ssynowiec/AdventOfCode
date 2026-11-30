// Usage: pnpm new <day>   -> creates "Day DD" with part files, test and empty data files
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';

const n = Number(process.argv[2]);
if (!Number.isInteger(n) || n < 1 || n > 25) throw new Error('Usage: pnpm new <1-25>');

const dd = String(n).padStart(2, '0');
const dir = `Day ${dd}`;
if (existsSync(dir)) throw new Error(`${dir} already exists`);
mkdirSync(dir);

const part = (name: 'partOne' | 'partTwo') => `import { readFile } from '@/helpers/read-file';

export const ${name} = (input: string): number => {
	const data = readFile(input);

	let result = 0;

	data.forEach(line => {});

	return result;
};
`;

const test = `import { partOne } from './part-one';
import { partTwo } from './part-two';

const example = __dirname + '/test.data.txt';
const input = __dirname + '/input.data.txt';

describe('Day ${dd}', () => {
	const expected1 = 0; // TODO: from the puzzle
	test(\`Part 1 should return \${expected1}\`, () => {
		expect(partOne(example)).toBe(expected1);
		console.log('Part 1:', partOne(input));
	});

	const expected2 = 0; // TODO: from the puzzle
	test.todo(\`Part 2 should return \${expected2}\`);
	// test(..., () => { expect(partTwo(example)).toBe(expected2); console.log('Part 2:', partTwo(input)); });
	void partTwo;
});
`;

const readme = `# --- Day ${dd}: ---

## [Source](http://adventofcode.com/2026/day/${n})

| Name | Correctness |
| :--- | :---------- |
| [Part One](https://github.com/ssynowiec/AdventOfCode/blob/main/2026/Day%20${dd}/part-one.ts) | in progress... |
| [Part Two](https://github.com/ssynowiec/AdventOfCode/blob/main/2026/Day%20${dd}/part-two.ts) | in progress... |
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
