import { partOne } from './part-one';
import { partTwo } from './part-two';

const example = `${__dirname}/test.data.txt`;

describe('Day 02', () => {
	const expected1 = 16; // TODO: from the puzzle
	test(`Part 1 should return ${expected1}`, () => {
		expect(partOne(example)).toBe(expected1);
	});

	const expected2 = 0; // TODO: from the puzzle (revealed after part 1); `pnpm check` enables this test
	test(`Part 2 should return ${expected2}`, () => {
		expect(partTwo(example)).toBe(expected2);
	});
});
