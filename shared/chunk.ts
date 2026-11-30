/** Splits into consecutive pieces of `size`; the last piece may be shorter. */
export const chunk = <T>(arr: T[], size: number): T[][] => {
	if (!Number.isInteger(size) || size < 1) throw new Error('chunk size must be a positive integer');
	return Array.from({ length: Math.ceil(arr.length / size) }, (_, i) => arr.slice(i * size, (i + 1) * size));
};
