/**
 * Product facts used in more than one place. Values come from reference/WEBSITE_GUIDE.md (§2, §B3).
 * Update here when the guide changes.
 */
export const product = {
	name: 'RAF Scatter',
	version: '0.1.0',
	author: 'Rizki Alfajri',
	studio: 'RAF Pictures',
	/** §B3: 5.0+, tested 5.0 and 5.1; 5.2 not yet. */
	blenderShort: 'Blender 5.0+',
	blenderTested: 'Tested on 5.0 and 5.1',
	platforms: 'Windows, macOS, Linux',

	/** §B3: every Download button points here; the file is raf_scatter.zip. Never the repo's "Download ZIP". */
	downloadUrl: 'https://github.com/rafpictures-studios/raf-scatter/releases',
	downloadFile: 'raf_scatter.zip',
	/** §B3: public source repo, linked in the footer next to Instagram and YouTube. */
	sourceUrl: 'https://github.com/rafpictures-studios/raf-scatter',

	// --- Placeholders: not in the guide yet, waiting for the author ---
	/** Release date of 0.1.0 for the changelog. Empty = "date to be announced". */
	releaseDate: '',
	/** Author links shown in the footer (same as `_LINKS` in the add-on's preferences.py). Empty = shown as plain text. */
	instagramUrl: 'https://www.instagram.com/rizqyalfajri/',
	youtubeUrl: 'https://www.youtube.com/@rafpictures_studios',
} as const;
