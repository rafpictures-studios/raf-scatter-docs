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
    'path-tools': {
        description: 'Path editing controls in the Blender viewport.',
        alt: 'The Paths overlay and the Pen, Draw and Tweak tool deck shown while editing a Path system.',
    },
    'path-mirror': {
        description: 'Path systems on a plane in Blender.',
        alt: 'Blender viewport showing mirrored paths selected on a plane and two systems in the RAF Scatter 0.2.0 panel.',
    },
	'npanel-overview': {
		description: 'N-panel overview with a ground, coloured systems, Masks and Animation open.',
		alt: 'The RAF Scatter N-panel: Target Ground, three colour-tagged scatter systems, Procedural Mode, an AO Mask and the Wind animation.',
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
	'mask-ao': {
		description: 'AO Mask before the bake (Bake AO), while baking (progress bar) and after (Radius, Invert, Re-bake AO).',
		alt: 'Three states of the AO Mask: the Bake AO button, the Baking AO progress bar, and the Radius and Invert settings with Re-bake AO.',
	},
	'animation-wind': {
		description: 'Animation section with Wind on: Reset, Copy, Paste and the wind settings.',
		alt: 'The Animation section with the Wind toggle, Reset, Copy and Paste, and the Speed, Power, Scale, Distortion and Switch Direction settings.',
	},
	'biome-load-progress': {
		description: 'Biome load progress bar above the Scatter System list.',
		alt: 'The Scatter System section showing the Loading Forest progress bar above the colour-tagged system list.',
	},
	'make-local-dialog': {
		description: 'Make Node Groups Local confirmation (link icon in the panel header).',
		alt: 'The Make Node Groups Local dialog with the Show All Inputs in Modifiers option.',
	},
	'delete-ground-confirm': {
		description: 'Delete Target Ground confirmation (press X on a ground).',
		alt: 'The Delete Target Ground dialog naming how many scatter systems and masks go with the ground.',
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
		description: 'Preferences: Biome Library with the My Biomes / Imported drop-down.',
		alt: 'RAF Scatter preferences, Biome Library showing My Biomes in the drop-down and the biome list.',
	},
	'prefs-installed-packs': {
		description: 'Preferences: an Imported biome with its details, and the Installed Packs row.',
		alt: 'RAF Scatter preferences, an Imported pack biome with its details, and Installed Packs with Open Folder and Uninstall.',
	},
	'install-pack-installer': {
		description: 'Install Pack file browser with the RAF Biome Installer panel.',
		alt: 'The Install Pack file browser with the RAF Biome Installer panel on the right.',
	},
	'export-pack-dialog': {
		description: 'Export Biome Pack dialog.',
		alt: 'The Export Biome Pack dialog with Name, Author, Version and the biome list.',
	},
	'path-create': {
		description: 'Create Path in a new Path system.',
		alt: 'The Create Path button above the Even and Random (Scatter) options, with Random selected.',
	},
	'path-tools': {
		description: 'The Path Tools pie menu.',
		alt: 'The Path Tools pie menu with Pen, Draw, Tweak and Exit over a path in the viewport.',
	},
	'path-even': {
		description: 'Even distribution with Stitch selected.',
		alt: 'A curved path beside the Even controls for Stitch element, type, spacing and shape.',
	},
	'path-random': {
		description: 'Random distribution with an object instance.',
		alt: 'Pebbles along a curved path and the Random (Scatter) controls, including Scale Min, Scale Max and Rotate Max.',
	},
	'path-mirror': {
		description: 'Mirror on the local X axis in Tweak.',
		alt: 'The X axis selected in the Mirror controls, with the active path and its mirrored counterpart in the viewport.',
	},
} satisfies Record<string, ShotSpec>;

export type ShotName = keyof typeof screenshots;
