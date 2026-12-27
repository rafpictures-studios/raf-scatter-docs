/**
 * Product facts used in more than one place. Values come from reference/WEBSITE_GUIDE.md (§2, §B3).
 * Update here when the guide changes.
 */
export const product = {
	name: 'RAF Scatter',
	version: '0.2.1',
	author: 'Rizki Alfajri',
	studio: 'RAF Pictures',
	/** §B3: 4.5+, tested on 4.5 LTS, 5.0, 5.1 and 5.2 LTS. */
	blenderShort: 'Blender 4.5+',
	blenderTested: 'Tested on 4.5 LTS, 5.0, 5.1 and 5.2 LTS',
	platforms: 'Windows, macOS, Linux',

	/** §B3: every Download button points here; the file is raf_scatter.zip. Never the repo's "Download ZIP". */
	downloadUrl: 'https://github.com/rafpictures-studios/raf-scatter/releases/download/v0.2.1/raf_scatter.zip',
	downloadFile: 'raf_scatter.zip',
	/** §B3: public source repo, linked in the footer next to Instagram and YouTube. */
	sourceUrl: 'https://github.com/rafpictures-studios/raf-scatter',

	// --- Placeholders: not in the guide yet, waiting for the author ---
	/** Release date of the current version for the changelog. Empty = "date to be announced". */
	releaseDate: '',
	/** Author links shown in the footer (same as `_LINKS` in the add-on's preferences.py). Empty = shown as plain text. */
	instagramUrl: 'https://www.instagram.com/rizqyalfajri/',
	youtubeUrl: 'https://www.youtube.com/@rafpictures_studios',
} as const;
