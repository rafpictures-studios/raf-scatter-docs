import type { ImageMetadata } from 'astro';

import logo from '../../reference/icons/raf_scatter_logo.png';
import manual from '../../reference/icons/manual.png';
import procedural from '../../reference/icons/procedural.png';
import seed from '../../reference/icons/seed.png';
import textureMask from '../../reference/icons/texture_mask.png';
import positionMask from '../../reference/icons/position_mask.png';
import slopeMask from '../../reference/icons/slope_mask.png';
import proximityMask from '../../reference/icons/proximity_mask.png';
import vertexMask from '../../reference/icons/vertex_mask.png';
import aoMask from '../../reference/icons/ao_mask.png';
import biome from '../../reference/icons/biome.png';
import brushAdd from '../../reference/icons/brush_line.png';
import brushDensity from '../../reference/icons/brush_density.png';
import brushGrow from '../../reference/icons/brush_grow.png';
import brushDelete from '../../reference/icons/brush_delete.png';
import brushSlide from '../../reference/icons/brush_slide.png';

/** Add-on icons from reference/icons/. `manual` is the Paint Mode icon. */
export const icons = {
	logo,
	paint: manual,
	procedural,
	seed,
	'texture-mask': textureMask,
	'position-mask': positionMask,
	'slope-mask': slopeMask,
	'proximity-mask': proximityMask,
	'vertex-mask': vertexMask,
	'ao-mask': aoMask,
	biome,
	'brush-add': brushAdd,
	'brush-density': brushDensity,
	'brush-grow': brushGrow,
	'brush-delete': brushDelete,
	'brush-slide': brushSlide,
} satisfies Record<string, ImageMetadata>;

export type IconName = keyof typeof icons;
