export type Grid<T = string> = T[][];
export type Pos = [row: number, col: number];

/** Cardinal directions as [dRow, dCol]: up, right, down, left. */
export const DIRS4: Pos[] = [
	[-1, 0],
	[0, 1],
	[1, 0],
	[0, -1],
];
/** All eight directions, clockwise from up. */
export const DIRS8: Pos[] = [
	[-1, 0],
	[-1, 1],
	[0, 1],
	[1, 1],
	[1, 0],
	[1, -1],
	[0, -1],
	[-1, -1],
];

/** Lines → 2D grid. Characters by default; pass `map` to convert, e.g. `Number`. */
export function parseGrid(lines: string[]): Grid;
export function parseGrid<T>(lines: string[], map: (char: string, pos: Pos) => T): Grid<T>;
export function parseGrid<T>(lines: string[], map?: (char: string, pos: Pos) => T) {
	return lines.map((line, r) => [...line].map((ch, c) => (map ? map(ch, [r, c]) : ch)));
}

export const inBounds = (grid: Grid<unknown>, [r, c]: Pos): boolean =>
	r >= 0 && r < grid.length && c >= 0 && c < (grid[r]?.length ?? 0);

/** Positions next to [r, c] that lie inside the grid. 4 directions by default, 8 with `diagonals`. */
export const neighbors = (grid: Grid<unknown>, [r, c]: Pos, diagonals = false): Pos[] =>
	(diagonals ? DIRS8 : DIRS4).map(([dr, dc]): Pos => [r + dr, c + dc]).filter(pos => inBounds(grid, pos));
