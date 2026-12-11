<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}

<style>
	:global(html),
	:global(body) {
		margin: 0;
		min-height: 100%;
		background-color: #000000;
		color: #f5f5ff;
		font-family:'Times New Roman', Times, serif;
	}

	:global(a){
		color: #a9caff;
		text-decoration: none;
	}

	:global(a:hover) {
		color: #ffffff;
		text-decoration: underline;
	}

	:global(input) {
		background-color: #111827;
		color: white;
		border: 1px solide #64748b;
		border-radius: 6px;
		padding: 10px;
	}

	:global(button) {
		background-color: black;
		color: gold;
		border: 1px solid white;
		border-radius: 6px;
		padding: 9px 15px;
		cursor: pointer;
		margin: 5px 0px 5px 0px;
	}

	:global(button:hover) {
		background-color: #40577c;
	}
</style>
