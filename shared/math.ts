export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

export const lcm = (a: number, b: number): number => (a === 0 || b === 0 ? 0 : Math.abs(a * b) / gcd(a, b));

/** gcd/lcm of a whole list, e.g. `gcdAll([12, 18, 24])`. Plain numbers: lcm results above 2^53 lose precision. */
export const gcdAll = (nums: number[]): number => nums.reduce(gcd);
export const lcmAll = (nums: number[]): number => nums.reduce(lcm);
