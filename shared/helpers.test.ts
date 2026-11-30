import { colsToRows } from './cols-to-rows';
import { chunk } from './chunk';
import { gcd, gcdAll, gcdBig, lcm, lcmAll, lcmAllBig, lcmBig } from './math';
import { memoize } from './memoize';
import { range } from './range';
import { splitBlocks } from './split-blocks';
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
	expect(gcdAll([])).toBe(0);
	expect(lcmAll([])).toBe(1);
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

test('range is [start, end)', () => {
	expect(range(1, 4)).toEqual([1, 2, 3]);
	expect(range(3, 3)).toEqual([]);
	expect(range(5, 2)).toEqual([]);
});

test('chunk', () => {
	expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
	expect(chunk([], 3)).toEqual([]);
	expect(() => chunk([1], 0)).toThrow();
});

test('memoize caches per arguments and speeds up recursion', () => {
	let calls = 0;
	const add = memoize((a: number, b: number) => {
		calls++;
		return a + b;
	});
	expect([add(1, 2), add(1, 2), add(2, 1)]).toEqual([3, 3, 3]);
	expect(calls).toBe(2);

	const fib: (n: number) => number = memoize(n => (n < 2 ? n : fib(n - 1) + fib(n - 2)));
	expect(fib(50)).toBe(12586269025);

	const byKey = memoize(
		(o: { id: number }) => o.id * 2,
		o => String(o.id),
	);
	expect(byKey({ id: 4 })).toBe(8);
});

test('bigint gcd / lcm are exact beyond 2^53', () => {
	expect(gcdBig(12n, 18n)).toBe(6n);
	expect(lcmBig(4n, 6n)).toBe(12n);
	expect(lcmBig(0n, 6n)).toBe(0n);
	expect(lcmAllBig([2n, 3n, 4n, 5n])).toBe(60n);
	expect(lcmAllBig([])).toBe(1n);
	const a = 9007199254740993n; // 2^53 + 1
	expect(lcmBig(a, 2n)).toBe(a * 2n);
});

test('splitBlocks splits on empty lines', () => {
	expect(splitBlocks(['a', '', 'b', 'c'])).toEqual([['a'], ['b', 'c']]);
	expect(splitBlocks(['a', '', '', 'b', ''])).toEqual([['a'], ['b']]);
	expect(splitBlocks([])).toEqual([]);
});
