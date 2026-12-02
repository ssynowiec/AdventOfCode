import { partOne } from './part-one';
import { partTwo } from './part-two';

const example = `${__dirname}/test.data.txt`;

describe('Day 01', () => {
	const expected1 = 186276;
	test(`Part 1 should return ${expected1}`, () => {
		expect(partOne(example)).toBe(expected1);
	});

	const expected2 = 193050;
	test(`Part 2 should return ${expected2}`, () => {
		expect(partTwo(example)).toBe(expected2);
	});
});
