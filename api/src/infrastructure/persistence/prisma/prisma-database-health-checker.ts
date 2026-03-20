import { Prisma } from '@prisma/client';
import type { PrismaClient } from '@prisma/client';

import type { DatabaseHealthChecker } from '../../../application/ports/database-health-checker.js';

export class PrismaDatabaseHealthChecker implements DatabaseHealthChecker {
	public constructor(private readonly prismaClient: PrismaClient) {}

	public async isHealthy(): Promise<boolean> {
		try {
			await this.prismaClient.$queryRaw(Prisma.sql`SELECT 1`);
			return true;
		} catch {
			return false;
		}
	}
}
