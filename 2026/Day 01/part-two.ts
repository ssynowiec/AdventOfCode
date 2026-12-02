import { readFile } from '@shared/read-file';

export const partTwo = (input: string): number => {
	const data = readFile(input);

	let result = 0;
	const map: Record<string, number> = {};

	data.forEach(line => {
		if (map[line]) {
			map[line] += 1;
		} else {
			map[line] = 1;
		}
	});

	let sortable = [];
	for (let value in map) {
		sortable.push([value, map[value]]);
	}

	sortable.sort((a, b) => a[1] - b[1]);
	console.log(
		Number(sortable[sortable.length - 1][0]),
		Number(sortable[sortable.length - 2][0]),
		Number(sortable[sortable.length - 3][0]),
	);

	result = Number(sortable[0][0]) * Number(sortable[1][0]) * Number(sortable[2][0]);

	return result;
};
