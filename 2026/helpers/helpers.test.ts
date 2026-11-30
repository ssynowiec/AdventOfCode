import { colsToRows } from './cols-to-rows';

test('colsToRows transposes', () => {
	expect(colsToRows([[1, 2], [3, 4]])).toEqual([[1, 3], [2, 4]]);
});
