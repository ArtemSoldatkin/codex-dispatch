import type { RequestHandler } from 'express';

import type { DatabaseHealthChecker } from '../../application/ports/database-health-checker.js';
import { getHealthStatus } from '../../application/use-cases/get-health-status.js';

export function createHealthHandler(databaseHealthChecker: DatabaseHealthChecker): RequestHandler {
	return async (_request, response) => {
		const healthStatus = await getHealthStatus(databaseHealthChecker);
		const statusCode = healthStatus.status === 'ok' ? 200 : 503;

		response.status(statusCode).json(healthStatus);
	};
}
