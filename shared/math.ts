export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

export const lcm = (a: number, b: number): number => (a === 0 || b === 0 ? 0 : Math.abs(a * b) / gcd(a, b));

/** gcd/lcm of a whole list, e.g. `gcdAll([12, 18, 24])`. Plain numbers: lcm results above 2^53 lose precision. */
export const gcdAll = (nums: number[]): number => nums.reduce(gcd);
export const lcmAll = (nums: number[]): number => nums.reduce(lcm);

/** Exact versions on bigint, for lcm results above 2^53 (e.g. cycle lengths). */
export const gcdBig = (a: bigint, b: bigint): bigint => (b === 0n ? (a < 0n ? -a : a) : gcdBig(b, a % b));

export const lcmBig = (a: bigint, b: bigint): bigint => {
	if (a === 0n || b === 0n) return 0n;
	const product = a * b;
	return (product < 0n ? -product : product) / gcdBig(a, b);
};

export const lcmAllBig = (nums: bigint[]): bigint => nums.reduce(lcmBig);
