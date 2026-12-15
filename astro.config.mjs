// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	// Live URL (WEBSITE_GUIDE §B3). Enables the sitemap and canonical URLs.
	site: 'https://raf-scatter-docs.vercel.app',
	// "Effectors" were renamed to "Masks" (WEBSITE_GUIDE §B3); keep the old URL working.
	redirects: {
		'/guide/effectors/': '/guide/masks/',
		'/biome-packs/pack-format/': '/biome-packs/creating/',
	},
	integrations: [
		starlight({
			title: 'RAF Scatter',
			description:
				'Documentation for RAF Scatter, an ecosystem scattering toolkit for Blender by Rizki Alfajri (RAF Pictures).',
			favicon: '/favicon.svg',
			credits: false,
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 2 },
			customCss: [
				'@fontsource-variable/geist/wght.css',
				'@fontsource-variable/geist-mono/wght.css',
				'./src/styles/tokens.css',
				'./src/styles/custom.css',
			],
			components: {
				Footer: './src/components/overrides/Footer.astro',
				Header: './src/components/overrides/Header.astro',
				Hero: './src/components/overrides/Hero.astro',
				MobileMenuToggle: './src/components/overrides/MobileMenuToggle.astro',
				PageFrame: './src/components/overrides/PageFrame.astro',
				PageTitle: './src/components/overrides/PageTitle.astro',
				Sidebar: './src/components/overrides/Sidebar.astro',
				SiteTitle: './src/components/overrides/SiteTitle.astro',
				ThemeSelect: './src/components/overrides/ThemeSelect.astro',
			},
			// Site map follows WEBSITE_GUIDE.md §B1.
			sidebar: [
				{ label: 'Home', link: '/' },
				{
					label: 'Getting Started',
					items: [
						{ label: 'Requirements', slug: 'getting-started/requirements' },
						{ label: 'Installation', slug: 'getting-started/installation' },
						{ label: 'Quick Start', slug: 'getting-started/quick-start' },
					],
				},
				{ label: 'Concepts', slug: 'concepts' },
				{
					label: 'User Guide',
					items: [
						{ label: 'The N-panel', slug: 'guide/n-panel' },
						{ label: 'Path Mode (Pro)', slug: 'guide/path-mode' },
						{ label: 'Paint Mode', slug: 'guide/paint-mode' },
						{ label: 'Procedural Mode', slug: 'guide/procedural-mode' },
						{ label: 'Instances & Scatter Library', slug: 'guide/instances-library' },
						{ label: 'Masks', slug: 'guide/masks' },
						{ label: 'Animation', slug: 'guide/animation' },
						{ label: 'Sharing .blend files', slug: 'guide/sharing-files' },
					],
				},
				{ label: 'Biomes', slug: 'biomes' },
				{
					label: 'Biome Packs',
					items: [
						{ label: 'Installing a Pack', slug: 'biome-packs/installing' },
						{ label: 'Creating a Pack', slug: 'biome-packs/creating' },
						{ label: 'Selling Packs', slug: 'biome-packs/selling' },
					],
				},
				{ label: 'Preferences & File Locations', slug: 'preferences' },
				{ label: 'Troubleshooting & FAQ', slug: 'troubleshooting' },
				{ label: 'Changelog & Roadmap', slug: 'changelog' },
			],
		}),
	],
});
