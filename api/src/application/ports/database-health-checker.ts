export interface DatabaseHealthChecker {
	isHealthy(): Promise<boolean>;
}
