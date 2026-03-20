export type DependencyStatus = 'up' | 'down';

export interface HealthStatus {
	status: 'ok' | 'degraded';
	service: string;
	timestamp: string;
	dependencies: {
		database: DependencyStatus;
	};
}
