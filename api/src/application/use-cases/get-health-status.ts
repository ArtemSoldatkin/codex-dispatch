import type { DatabaseHealthChecker } from '../ports/database-health-checker.js';
import type { HealthStatus } from '../../domain/health.js';

const SERVICE_NAME = 'api';

export async function getHealthStatus(
	databaseHealthChecker: DatabaseHealthChecker
): Promise<HealthStatus> {
	const databaseIsHealthy = await databaseHealthChecker.isHealthy();

	return {
		status: databaseIsHealthy ? 'ok' : 'degraded',
		service: SERVICE_NAME,
		timestamp: new Date().toISOString(),
		dependencies: {
			database: databaseIsHealthy ? 'up' : 'down'
		}
	};
}
