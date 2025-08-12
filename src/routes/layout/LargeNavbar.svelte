<script>
	import Logo from '$lib/images/Logo.svelte';
	import Divider from './Divider.svelte';
	import { clickOutside } from '$lib/utils/clickOutside.js';
	let out = false;

	const dropdown = [
		{
			name: 'Resources',
			link: '/resources'
		},
		{
			name: 'In Progress',
			link: '/progress'
		},
		{
			name: 'About Me',
			link: '/about'
		}
	];
</script>

<header
	class="fixed top-0 left-0 right-0 z-50 flex flex-row items-center gap-2 p-2 text-xl sm:h-auto align-middle bg-base-500 text-white"
>
	<a class=" items-center px-4 flex" href="/">
		<Logo size={12} />
	</a>

	<Divider />
	<a class="flex items-center px-8 py-2 rounded-sm hover:bg-base-600" href="/">Home</a>
	<Divider />
	<a class="flex items-center px-8 py-2 rounded-sm hover:bg-base-600" href="/gallery">Gallery</a>
	
	<div class="flex-1" />
	<h2 class="mr-4 text-xl">Name</h2>
</header>

<style>
	header {
		font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
		z-index: 1000;
	}

	

	.rectangle-clip-hidden {
		clip-path: inset(0% 0% 100% 0%);
	}

	.rectangle-clip-visible {
		clip-path: inset(0% 0% 0% 0%);
	}
	* {
		transition: all 0.5s ease-in-out;
	}
</style>
