/** [start, end) as a list, e.g. `range(1, 4)` → `[1, 2, 3]`. Empty when end <= start. */
export const range = (start: number, end: number): number[] =>
	Array.from({ length: Math.max(0, end - start) }, (_, i) => start + i);
