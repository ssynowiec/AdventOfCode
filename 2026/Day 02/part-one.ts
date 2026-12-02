import { readFile } from '@shared/read-file';

export const partOne = (input: string): number => {
	let currentPoint = 0,
		index = 0;
	const pattern = readFile(input)[0]?.split('');
	console.log(`Pattern: ${pattern}`);

	if (!pattern) {
		throw new Error(`No pattern found in input file: ${input}`);
	}

	let result = 0;

	const points = 'roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv'.repeat(1000);

	points.split('').forEach((point, i) => {
		if (i === 0) {
			return;
		}
		if (point === pattern[index]) {
			console.log(`Found ${point} at index ${i}, currentPoint: ${currentPoint}, adding ${i - currentPoint} to result`);
			result += i - currentPoint;
			console.log(result);
			currentPoint = i;
			index++;
		}
	});
	console.log(result);
	return result;
};
