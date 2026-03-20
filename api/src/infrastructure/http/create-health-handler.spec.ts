import { describe, expect, it, vi } from 'vitest';

import { createHealthHandler } from './create-health-handler.js';

describe('createHealthHandler', () => {
	it('writes an ok response when the database is healthy', async () => {
		const json = vi.fn();
		const status = vi.fn(() => ({ json }));
		const handler = createHealthHandler({
			isHealthy: async () => true
		});

		await handler({} as never, { status } as never, vi.fn());

		expect(status).toHaveBeenCalledWith(200);
		expect(json).toHaveBeenCalledWith(
			expect.objectContaining({
				status: 'ok',
				service: 'api',
				dependencies: { database: 'up' }
			})
		);
	});
});
