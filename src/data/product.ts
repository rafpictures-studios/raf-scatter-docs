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

	// --- Placeholders: not in the guide yet, waiting for the author ---
	/** Download page for the add-on .zip. Empty = placeholder button. */
	downloadUrl: '',
	/** Release date of 0.1.0 for the changelog. Empty = "date to be announced". */
	releaseDate: '',
	/** Author links shown in the footer (same as `_LINKS` in the add-on's preferences.py). Empty = shown as plain text. */
	instagramUrl: 'https://www.instagram.com/rizqyalfajri/',
	youtubeUrl: 'https://www.youtube.com/@rafpictures_studios',
} as const;
