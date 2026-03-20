<script lang="ts">
	import { appDescription, appTitle } from '$lib/app-meta';
</script>

<svelte:head>
	<title>{appTitle}</title>
	<meta name="description" content={appDescription} />
</svelte:head>

<section class="mx-auto flex min-h-screen max-w-4xl flex-col justify-center gap-6 px-6 py-16">
	<p class="text-sm font-medium tracking-[0.3em] text-slate-500 uppercase">codex-dispatch</p>
	<h1 class="max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
		{appTitle}
	</h1>
	<p class="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
		{appDescription}
	</p>
	<div class="flex flex-wrap gap-3 text-sm text-slate-600">
		<span class="rounded-full border border-slate-200 px-3 py-1">SvelteKit</span>
		<span class="rounded-full border border-slate-200 px-3 py-1">TypeScript</span>
		<span class="rounded-full border border-slate-200 px-3 py-1">Tailwind CSS</span>
		<span class="rounded-full border border-slate-200 px-3 py-1">ESLint</span>
		<span class="rounded-full border border-slate-200 px-3 py-1">Prettier</span>
		<span class="rounded-full border border-slate-200 px-3 py-1">Vitest</span>
	</div>
</section>
