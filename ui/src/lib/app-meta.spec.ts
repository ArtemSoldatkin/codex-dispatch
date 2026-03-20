import { describe, expect, it } from 'vitest';

import { appDescription, appTitle } from './app-meta';

describe('app metadata', () => {
	it('exposes the configured homepage title', () => {
		expect(appTitle).toBe('UI workspace ready');
	});

	it('describes the configured frontend toolchain', () => {
		expect(appDescription).toContain('SvelteKit');
		expect(appDescription).toContain('Tailwind CSS');
		expect(appDescription).toContain('Vitest');
	});
});
