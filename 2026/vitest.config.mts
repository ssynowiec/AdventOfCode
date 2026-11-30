import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
	resolve: {
		alias: {
			'@shared': fileURLToPath(new URL('../shared', import.meta.url)),
			'@': fileURLToPath(new URL('.', import.meta.url)),
		},
	},
	test: { globals: true, include: ['Day */index.test.ts', '../shared/*.test.ts'] },
});
