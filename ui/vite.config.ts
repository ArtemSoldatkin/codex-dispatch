import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), '');
	const apiProtocol = env.VITE_API_PROTOCOL ?? env.API_PROTOCOL ?? 'http';
	const apiDomain = env.VITE_API_DOMAIN ?? env.API_DOMAIN ?? 'localhost';
	const apiPort = env.VITE_API_PORT ?? env.API_PORT ?? '3000';
	const apiUrl = env.VITE_API_URL ?? `${apiProtocol}://${apiDomain}:${apiPort}`;
	const apiPath = env.VITE_API_PATH ?? '/api';
	const uiHost = env.UI_BIND_HOST ?? env.HOST ?? '0.0.0.0';
	const uiPort = Number.parseInt(env.UI_PORT ?? env.PORT ?? '5173', 10);

	return {
		plugins: [tailwindcss(), sveltekit()],
		server: {
			host: uiHost,
			port: uiPort,
			proxy: {
				[apiPath]: {
					target: apiUrl,
					changeOrigin: true
				}
			}
		},
		test: {
			expect: { requireAssertions: true },
			environment: 'node',
			include: ['src/**/*.{test,spec}.{js,ts}'],
			exclude: ['src/lib/server/**']
		}
	};
});
