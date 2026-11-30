/**
 * Caches results per arguments. Default key is `JSON.stringify(args)`, which is fine for numbers, strings and
 * plain arrays; pass `key` for anything else (e.g. objects with Map/Set, or a cheaper key like `${r},${c}`).
 * For recursive functions, wrap the recursive reference: `const f = memoize((n: number): number => n < 2 ? n : f(n - 1) + f(n - 2))`.
 */
export const memoize = <A extends unknown[], R>(
	fn: (...args: A) => R,
	key: (...args: A) => string = (...args) => JSON.stringify(args),
): ((...args: A) => R) => {
	const cache = new Map<string, R>();
	return (...args) => {
		const k = key(...args);
		if (!cache.has(k)) cache.set(k, fn(...args));
		return cache.get(k) as R;
	};
};
