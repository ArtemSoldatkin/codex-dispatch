import express, { type Express } from 'express';

import type { DatabaseHealthChecker } from '../../application/ports/database-health-checker.js';
import { createHealthHandler } from './create-health-handler.js';

export function createApp(databaseHealthChecker: DatabaseHealthChecker): Express {
	const app = express();
	const healthHandler = createHealthHandler(databaseHealthChecker);

	app.use(express.json());

	app.get('/health', healthHandler);
	app.get('/api/health', healthHandler);

	return app;
}
