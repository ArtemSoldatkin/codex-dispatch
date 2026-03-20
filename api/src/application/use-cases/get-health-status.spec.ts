import { describe, expect, it } from 'vitest';

import { getHealthStatus } from './get-health-status.js';

describe('getHealthStatus', () => {
	it('returns ok when the database dependency is healthy', async () => {
		const result = await getHealthStatus({
			isHealthy: async () => true
		});

		expect(result.status).toBe('ok');
		expect(result.service).toBe('api');
		expect(result.dependencies.database).toBe('up');
		expect(new Date(result.timestamp).toString()).not.toBe('Invalid Date');
	});

	it('returns degraded when the database dependency is unavailable', async () => {
		const result = await getHealthStatus({
			isHealthy: async () => false
		});

		expect(result.status).toBe('degraded');
		expect(result.dependencies.database).toBe('down');
	});
});
