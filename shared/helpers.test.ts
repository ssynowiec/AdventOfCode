import { colsToRows } from './cols-to-rows';
import { gcd, gcdAll, lcm, lcmAll } from './math';
import { DIRS4, inBounds, neighbors, parseGrid } from './grid';
import { sum } from './sum';

test('colsToRows transposes', () => {
	expect(
		colsToRows([
			[1, 2],
			[3, 4],
		]),
	).toEqual([
		[1, 3],
		[2, 4],
	]);
});

test('sum', () => {
	expect(sum([])).toBe(0);
	expect(sum([1, 2, 3])).toBe(6);
});

test('gcd / lcm', () => {
	expect(gcd(12, 18)).toBe(6);
	expect(gcd(0, 5)).toBe(5);
	expect(lcm(4, 6)).toBe(12);
	expect(lcm(0, 6)).toBe(0);
	expect(gcdAll([12, 18, 24])).toBe(6);
	expect(lcmAll([2, 3, 4, 5])).toBe(60);
});

test('parseGrid', () => {
	expect(parseGrid(['ab', 'cd'])).toEqual([
		['a', 'b'],
		['c', 'd'],
	]);
	expect(parseGrid(['12', '34'], Number)).toEqual([
		[1, 2],
		[3, 4],
	]);
	expect(parseGrid(['.#'], (ch, [r, c]) => `${ch}${r}${c}`)).toEqual([['.00', '#01']]);
});

test('inBounds', () => {
	const g = parseGrid(['ab', 'cd']);
	expect(inBounds(g, [1, 1])).toBe(true);
	expect(inBounds(g, [2, 0])).toBe(false);
	expect(inBounds(g, [0, -1])).toBe(false);
});

test('neighbors respects edges and diagonals', () => {
	const g = parseGrid(['abc', 'def', 'ghi']);
	expect(neighbors(g, [0, 0])).toEqual([
		[0, 1],
		[1, 0],
	]);
	expect(neighbors(g, [0, 0], true)).toEqual([
		[0, 1],
		[1, 1],
		[1, 0],
	]);
	expect(neighbors(g, [1, 1])).toHaveLength(DIRS4.length);
	expect(neighbors(g, [1, 1], true)).toHaveLength(8);
});
