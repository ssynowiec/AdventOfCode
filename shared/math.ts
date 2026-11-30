export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

export const lcm = (a: number, b: number): number => (a === 0 || b === 0 ? 0 : Math.abs(a * b) / gcd(a, b));

/** gcd/lcm of a whole list, e.g. `gcdAll([12, 18, 24])`. Empty list: gcd 0, lcm 1. Plain numbers: lcm above 2^53 loses precision. */
export const gcdAll = (nums: number[]): number => nums.reduce((acc, n) => gcd(acc, n), 0);
export const lcmAll = (nums: number[]): number => nums.reduce((acc, n) => lcm(acc, n), 1);

/** Exact versions on bigint, for lcm results above 2^53 (e.g. cycle lengths). */
const absBig = (n: bigint): bigint => (n < 0n ? -n : n);

export const gcdBig = (a: bigint, b: bigint): bigint => (b === 0n ? absBig(a) : gcdBig(b, a % b));

export const lcmBig = (a: bigint, b: bigint): bigint => {
	if (a === 0n || b === 0n) return 0n;
	return absBig(a * b) / gcdBig(a, b);
};

export const lcmAllBig = (nums: bigint[]): bigint => nums.reduce((acc, n) => lcmBig(acc, n), 1n);
