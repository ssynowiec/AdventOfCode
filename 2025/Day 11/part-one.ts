import { readFile } from '@/helpers/read-file';

export const partOne = (input: string): number => {
	const data = readFile(input);

	let result = 0;

	const findDevice = (dev: string) => {
		return data.find(el => el.startsWith(`${dev}:`));
	};

	const checkOutputs = (dev: string) => {
		const [_, _outputs] = dev.split(': ');

		if (_outputs === 'out') {
			result++;
			return;
		}

		const outputs = _outputs.split(' ');

		outputs.map(output => {
			const dev = findDevice(output);

			if (!dev) {
				return;
			}

			checkOutputs(dev);
		});
	};

	const start = findDevice('you');

	checkOutputs(start!);

	return result;
};
