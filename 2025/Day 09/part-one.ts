import { readFile } from '@/helpers/read-file';

export const partOne = (input: string): number => {
	const data = readFile(input);

	let result = 0;

	data.forEach((line, i) => {
		const [x1, y1] = line.split(',').map(Number);

		data.forEach(line => {
			const [x2, y2] = line.split(',').map(Number);
			const x = Math.abs(x1 - x2) + 1;
			const y = Math.abs(y1 - y2) + 1;

			const area = x * y;

			result = Math.max(result, area);
		});
	});

	return result;
};
