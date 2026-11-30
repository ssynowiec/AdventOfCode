import { readFileSync } from 'node:fs';

/** Lines of the file, without the trailing empty line. Throws if the file is missing. */
export const readFile = (filename: string): string[] =>
	readFileSync(filename, 'utf-8').trimEnd().split(/\r?\n/);
