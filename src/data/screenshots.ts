/**
 * Screenshot checklist from WEBSITE_GUIDE.md §B2.
 *
 * Drop a file named `<key>.png` (or .jpg / .webp / .gif / .mp4 / .webm) into
 * `reference/screenshots/` and it replaces the placeholder on the next build.
 */
export interface ShotSpec {
	/** What the screenshot must show (from §B2). Shown on the placeholder. */
	description: string;
	/** Alt text for the real image. */
	alt: string;
	/** Suggested file type, shown on the placeholder. */
	format?: string;
	/** Use another screenshot's file for this slot (base name in reference/screenshots/). */
	file?: string;
}

export const screenshots = {
	'npanel-overview': {
		description: 'N-panel overview with a ground, two systems, and the Masks section open.',
		alt: 'The RAF Scatter N-panel with a Target Ground, two scatter systems and the Masks section open.',
	},
	'painting-session': {
		description: 'Painting session: brush toolbar, ring cursor, HUD.',
		alt: 'A painting session in the 3D Viewport with the scatter brush toolbar, the ring cursor and the HUD.',
		format: 'gif / mp4',
	},
	'brush-pie': {
		description: 'Brush pie (Alt+Shift+W).',
		alt: 'The brush pie menu with the five scatter brushes and Exit.',
	},
	'procedural-instances': {
		description: 'Procedural Mode with instances.',
		alt: 'The Procedural Mode panel with Density, Distance Min, Seed and the instance settings, next to Scatter System and Masks.',
		file: 'npanel-overview',
	},
	'mask-texture': {
		description: 'Texture Mask with Edge Blend on (before/after renders work well).',
		alt: 'Scatter shaped by a Texture Mask with Edge Blend.',
	},
	'mask-position': {
		description: 'Position Mask with Edge Blend on (before/after renders work well).',
		alt: 'Scatter shaped by a Position Mask with Edge Blend.',
	},
	'mask-slope': {
		description: 'Slope Mask with Edge Blend on (before/after renders work well).',
		alt: 'Scatter shaped by a Slope Mask with Edge Blend.',
	},
	'mask-proximity': {
		description: 'Proximity Mask with Edge Blend on (before/after renders work well).',
		alt: 'Scatter shaped by a Proximity Mask with Edge Blend.',
	},
	'mask-vertex': {
		description: 'Vertex Mask with Edge Blend on (before/after renders work well).',
		alt: 'Scatter shaped by a Vertex Mask with Edge Blend.',
	},
	'masks-copy-paste': {
		description: 'Mask multi-select + Copy/Paste.',
		alt: 'Several masks selected in the Masks list, with Copy Selected and Paste in the side column.',
	},
	'biome-browser-my-biomes': {
		description: 'Biome browser dialog, My Biomes view.',
		alt: 'The biome browser showing My Biomes.',
	},
	'biome-browser-imported': {
		description: 'Biome browser dialog, Imported view.',
		alt: 'The biome browser showing Imported biomes from installed packs.',
	},
	'prefs-biome-library-list': {
		description: 'Preferences: Biome Library in List view.',
		alt: 'RAF Scatter preferences, Biome Library in List view.',
	},
	'prefs-biome-library-thumbnails': {
		description: 'Preferences: Biome Library in Thumbnails view.',
		alt: 'RAF Scatter preferences, Biome Library in Thumbnails view.',
	},
	'prefs-installed-packs': {
		description: 'Preferences: Installed Packs row.',
		alt: 'RAF Scatter preferences, Installed Packs with Open Folder and Uninstall.',
	},
	'install-pack-installer': {
		description: 'Install Pack file browser with the RAF Biome Installer panel.',
		alt: 'The Install Pack file browser with the RAF Biome Installer panel on the right.',
	},
	'export-pack-dialog': {
		description: 'Export Biome Pack dialog.',
		alt: 'The Export Biome Pack dialog with Name, Author, Version and the biome list.',
	},
} satisfies Record<string, ShotSpec>;

export type ShotName = keyof typeof screenshots;
