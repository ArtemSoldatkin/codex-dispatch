import { createServer } from 'node:http';

import { createApp } from './infrastructure/http/create-app.js';
import { createPrismaClient } from './infrastructure/persistence/prisma/create-prisma-client.js';
import { PrismaDatabaseHealthChecker } from './infrastructure/persistence/prisma/prisma-database-health-checker.js';

const DEFAULT_PORT = 3000;
const DEFAULT_HOST = '0.0.0.0';

const prismaClient = createPrismaClient();
const databaseHealthChecker = new PrismaDatabaseHealthChecker(prismaClient);
const app = createApp(databaseHealthChecker);
const server = createServer(app);
const host = process.env.HOST ?? DEFAULT_HOST;
const port = Number.parseInt(process.env.PORT ?? `${DEFAULT_PORT}`, 10);

async function shutdown(signal: string): Promise<void> {
	server.close(async () => {
		await prismaClient.$disconnect();
		process.exit(0);
	});

	setTimeout(async () => {
		await prismaClient.$disconnect();
		process.exit(1);
	}, 10_000).unref();

	console.info(`Received ${signal}, shutting down API server`);
}

server.listen(port, host, () => {
	console.info(`API server listening on ${host}:${port}`);
});

process.on('SIGINT', () => {
	void shutdown('SIGINT');
});

process.on('SIGTERM', () => {
	void shutdown('SIGTERM');
});
