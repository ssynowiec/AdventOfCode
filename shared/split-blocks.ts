/** Splits lines into groups separated by one or more empty lines, e.g. `['a', '', 'b', 'c']` → `[['a'], ['b', 'c']]`. */
export const splitBlocks = (lines: string[]): string[][] =>
	lines
		.reduce<string[][]>(
			(blocks, line) => {
				if (line === '') {
					if (blocks.at(-1)?.length) blocks.push([]);
				} else blocks.at(-1)?.push(line);
				return blocks;
			},
			[[]],
		)
		.filter(block => block.length > 0);
