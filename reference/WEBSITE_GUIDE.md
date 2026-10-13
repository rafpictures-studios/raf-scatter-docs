# RAF Scatter — Website Documentation Guide

> **Purpose of this file.** This is the knowledge source for building the RAF Scatter documentation website. Part A is the user-facing documentation content (write the website pages from it). Part B is guidance for whoever builds the site: page structure, screenshots to capture, and facts that must not be changed.
>
> Product facts in this file match RAF Scatter **0.1.0** as tested in Blender 5.0 and 5.1. Author: **Rizki Alfajri** (RAF Pictures). Release model: **free add-on**; biome packs can be shared or sold separately.

---

# PART A — Documentation content

## 1. What is RAF Scatter?

RAF Scatter is an ecosystem scattering toolkit for Blender. It places plants, rocks and any other objects on a surface ("ground") using Geometry Nodes, with two ways of working:

- **Paint Mode** — paint the scatter by hand with brushes, directly on the ground.
- **Procedural Mode** — let RAF Scatter distribute points automatically over the whole ground, then shape the result with masks.

Everything lives in one N-panel tab. Setups can be saved as **biomes** (reusable ecosystem presets) and shared as **biome packs** (`.rafpack`) that carry their own assets, so another user can load them without your asset library.

Key features:
- Two scatter modes: hand painting with a custom brush toolbar, and procedural distribution.
- Instancing from any object or collection, with random scale, rotation and offset.
- Stackable **masks**: Texture, Position, Slope, Proximity, Vertex Group, each with an optional Edge Blend.
- Random seed button on every Seed value.
- Alt-click isolate for systems and masks, Outliner-style multi-select and copy/paste for masks.
- **Biomes:** save every scatter system of a ground as one preset with a thumbnail, load it onto any other ground.
- **Biome packs:** export biomes plus all their meshes, materials and textures into one file; install packs with one click.
- Integration with Blender's Asset Browser ("Scatter Library").

## 2. Requirements

- **Blender 5.0 or newer** (tested on 5.0 and 5.1).
- Blender 5.2 is **not supported yet** — 5.2 changed how Geometry Nodes modifier values are accessed from Python. Support is planned.
- Windows, macOS and Linux (pure Python add-on).

## 3. Installation

1. Download `raf_scatter.zip` from the [GitHub Releases page](https://github.com/rafpictures-studios/raf-scatter/releases). Do not unzip it. (GitHub's green **Code > Download ZIP** button is not an installable add-on — it wraps the files in a `raf-scatter-main` folder.)
2. In Blender: **Edit > Preferences > Add-ons**, click the drop-down arrow at the top right, choose **Install from Disk…**, and select the zip.
3. Enable **RAF Scatter** in the list.
4. In the 3D Viewport press **N** and open the **RAF Scatter** tab.

Updating: install the new zip the same way; your saved biomes and installed packs stay where they are (they live in your Blender user folder, not inside the add-on).

## 4. Core concepts

The workflow always follows the same chain: **Target Ground → Scatter System → Masks**.

| Term | Meaning |
|---|---|
| **Target Ground** | The mesh the scatter sits on. Every scatter system belongs to one ground. One mesh can be one ground only. |
| **Scatter System** | One layer of scattered points + instances on a ground (for example "grass", "rocks"). Each system is a Curves object with its own Geometry Nodes stack. Its type (Paint or Procedural) is fixed when it is created. |
| **Instances** | The object or collection that is placed on every point. |
| **Mask** | A filter in a system's stack that removes or keeps points (by texture, height, slope, distance, or a painted vertex group). Masks stack; the newest is on top. |
| **Biome** | A saved preset of *all* scatter systems of one ground (settings, instances, masks, seeds). |
| **Biome Pack** | A `.rafpack` file that bundles one or more biomes together with their assets, for sharing. |

New systems are named automatically (`paintScatter_01`, `proceduralScatter_01`) and are renamed to `<instance name>_scatter` when you pick an instance — unless you typed your own name, which is never overwritten.

## 5. Quick start

1. **Add a ground.** Select your terrain mesh and click **Add Selected as Ground** (or **Add Ground** and pick it from the list).
2. **Add a scatter system.** In *Scatter System* click **+** and choose **Paint** or **Procedural**.
3. **Choose what to scatter.** Click **Use Instances**, then pick an **Object** or switch to **Collection**. Or click **Open Library** to import an asset from the Asset Browser.
4. **Distribute.**
   - Procedural: adjust **Density** and **Distance Min**.
   - Paint: click **Start Painting** and paint on the ground with the brush toolbar on the left.
5. **Shape it** with masks (optional): open *Masks*, click **+** and add a mask.
6. **Save it as a biome** (optional): click the biome button in the Scatter System side column → **Save Biome Preset**.

## 6. The N-panel

The RAF Scatter tab has these sections, top to bottom.

### 6.1 Target Ground
- Ground drop-down, **select** (selects the ground in the viewport), **+** add ground (popup picker), **trash** remove ground.
- **Add Selected as Ground** uses the active mesh.
- Removing a ground also removes every scatter system and mask built on it (you are asked to confirm). The ground mesh itself and your assets are never deleted.

### 6.2 Scatter System
- List of the systems of the active ground. Click to select; double-click to rename.
- Eye / camera icons: viewport / render visibility. **Alt-click** an icon to **isolate** that system (hide all others); Alt-click again to show all.
- Side column: **+** Add (Paint / Procedural), **−** Remove, **Duplicate**, then **Biomes** (opens the biome browser) and **Biome Settings** (opens the add-on preferences).
- A new system is placed in the same collection as its ground.

### 6.3 Paint Mode
For Paint systems.
- **Start Painting** enters the painting session on that system's curve. The button turns red and reads **Stop Painting** while you paint.
- **Use Instances** adds instancing. Then:
  - **Open Library** — import an asset from the Asset Browser (see §9).
  - **Object / Collection** switch and picker.
  - **Seed** (with random seed button), **Scale Min / Scale Max**, **Random Rotation**, **Translation**, **Local Space**.
  - **Edge Falloff / Falloff** — shown when the system has masks.

### 6.4 Procedural Mode
For Procedural systems.
- **Density** — points per area.
- **Distance Min** — minimum spacing between points.
- **Seed** — with random seed button.
- **Use Instances**, then **Open Library**, **Object / Collection**, **Align Surface**, **Scale Min / Scale Max**, **Random Rotation**, **Translation**, **Local Space**, and **Edge Falloff / Falloff** when masks exist.

### 6.5 Masks
Collapsed by default. A list of the masks of the active system plus their settings.
- Side column: **+** Add mask, **−** Remove, **Duplicate**, **Copy Selected**, **Paste**.
- **Selecting:** click selects one; **Shift-click** or **Ctrl-click** adds/removes from the selection (like the Outliner). Unselected rows are dimmed while several are selected. Double-click renames.
- **Copy Selected / Paste:** copy one or more masks (with all values) and paste them on top of another system's stack — also across systems. Slope and Vertex masks are skipped when pasting into a Paint system.
- Eye / camera icons toggle the mask; **Alt-click** isolates it.

See §8 for every mask.

## 7. Paint Mode in depth

### 7.1 Painting session
Click **Start Painting**. RAF Scatter switches the curve into Curves sculpt mode and prepares the viewport:
- The left toolbar shows only the five **scatter brushes**.
- A **flat ring cursor** follows the ground under the mouse (it stays flat on uneven terrain).
- A small **HUD** at the bottom left shows the active brush and its shortcuts.

End the session with **Stop Painting**, **Tab**, the brush pie's **Exit**, switching to another system, or adding a new system. Everything returns to Blender's defaults.

### 7.2 Brushes

| Brush | What it does |
|---|---|
| **Add** | Place new points on the ground. |
| **Density** | Add or remove points to reach a local density. |
| **Grow** | Grow points within the brush. |
| **Delete** | Remove points within the brush. |
| **Slide** | Slide points along the ground. |

Changing brush always selects all points first, so the brush acts on everything.

### 7.3 Shortcuts while painting

| Key | Action |
|---|---|
| **F** | Brush size |
| **Shift+F** | Brush strength (Add, Density, Grow, Slide) |
| **Alt+Shift+W** | Brush pie (all five brushes + Exit) |
| **Tab** | Leave painting (to Object Mode) |

### 7.4 Paint curves are protected
A Paint system's curve **cannot enter Edit Mode** — its points are edited only through Start Painting. Tab on that curve shows a warning; choosing Edit Mode from the mode menu sends it straight back to Object Mode with a message. Your own curves, meshes and Procedural systems keep Blender's normal Edit Mode.

## 8. Masks

Add masks with **+** in the Masks section. Each has an **Invert** option, and most have an optional **Edge Blend** that breaks up the mask border with noise (Mode, Value, Seed, Scale, Detail, Roughness).

| Mask | Filters by | Main settings | Available in |
|---|---|---|---|
| **Texture Mask** | A procedural or image texture | Type: **Noise / Voronoi / Wave / Image**; Invert Color, Level, Scale, Detail, Roughness, Seed (per type); Image + Scale UV for Image; Wave adds Across, Distortion, Distortion Scale, Offset | Paint & Procedural |
| **Position Mask** | Height / position on an axis | Axis, Position, Level, Invert, Edge Blend | Paint & Procedural |
| **Slope Mask** | Surface steepness | Position, Rotate X, Rotate Y, Invert, Edge Blend | Procedural only |
| **Proximity Mask** | Distance to an object or collection | Object / Collection target, Distance, Invert, Edge Blend | Paint & Procedural |
| **Vertex Mask** | A painted vertex group on the ground | **Paint New** (Start Paint opens Weight Paint on the ground) or **Existing Group**; Invert, Edge Blend | Procedural only |

Every **Seed** value in the panel has a dice button that rolls a new random seed. New systems, instances and masks start with a random seed so two of them never look identical.

## 9. Scatter Library (Asset Browser)

**Open Library** opens Blender's Asset Browser filtered to objects and collections. Select one asset and click **Import Selected Asset** in the RAF Scatter side panel to use it as the system's instance; select several to import them as one collection (you are asked for a name). Imported assets go into a hidden **SCATTER** collection and are reused when imported again.

Set which library opens by default in **Preferences > RAF Scatter > Scatter Library**. Register your own libraries in **Preferences > File Paths > Asset Libraries**.

## 10. Biomes

A biome stores **all scatter systems of one ground**: their type, distribution values, instances, masks, seeds and visibility. Painted points are not stored — Paint systems load with their settings and an empty canvas.

### 10.1 Biome browser
Click the **Biomes** button in the Scatter System side column.
- **Save Biome Preset** — enter a name; an existing name is overwritten.
- **My Biomes / Imported** drop-down — your own biomes or biomes from installed packs.
- Click the preview to pick a biome; its info (pack, system count, dates) shows below.
- **Load Biome** adds its systems on top of the active ground. One load is one undo step.

Instances are found again automatically: assets from an asset library are re-imported from that library; assets from a pack come from the pack; other objects are matched by name in the scene. Anything that cannot be found is reported and left empty.

### 10.2 Managing biomes (Preferences)
**Edit > Preferences > Add-ons > RAF Scatter > Biome Library**, or the **Biome Settings** button in the N-panel.
- **My Biomes / Imported** drop-down.
- **List** or **Thumbnails** view (icons at the right); in Thumbnails a **Size** slider (64–256 px). Click a biome's name to select it.
- My Biomes: **Rename**, **Delete**, **Open Folder**; **Set Preview** picks a .png/.jpg as the thumbnail.
- Imported biomes are read-only (uninstall the pack instead).
- Details: preview, system counts, created/modified dates, file location.

## 11. Biome Packs (`.rafpack`)

A biome pack is one file that contains biomes **and everything they need**: the instance meshes, materials and textures (packed), plus Texture Mask images. The person who installs it does not need your asset library.

### 11.1 Installing a pack (users)
1. **Preferences > RAF Scatter > Biome Library > Install Pack…**
2. Choose a `.rafpack` file — or the `.zip` you downloaded, if it contains one `.rafpack`.
3. The **RAF Biome Installer** panel on the right shows the pack name, version, author, number of biomes and size, and warns if an older version will be replaced.
4. Keep **Add pack assets to Asset Browser** on if you also want to drag the pack's assets from the Asset Browser.
5. Click **Install Pack**. Its biomes appear under **Imported**.

**Installed Packs** lists every pack in one row: name · version · author · biome count, with **Open Folder** and **Uninstall**. Uninstall removes the pack, its biomes and its asset library entry.

### 11.2 Creating a pack (creators)
1. Save your biomes first (biome browser → Save Biome Preset), each with a preview (Preferences → Set Preview).
2. **Preferences > RAF Scatter > Biome Library > Export Pack…**
3. Fill in **Name**, **Author** (remembered), **Version**, tick the biomes to include, click **Export…**, choose where to save the `.rafpack`.
4. RAF Scatter collects every asset the biomes use — from all your asset-library files and from the open file — into one `assets.blend`, packs all textures, and writes the pack. This runs in a background Blender process; Blender waits a moment while it works. Your open file is not changed.
5. Assets or images that could not be found are listed as "not included".

**Only include assets you have the right to share.** Packs never contain file paths from your computer.

### 11.3 What is inside a pack
A `.rafpack` is a regular zip:

```
MyPack.rafpack
├── pack.json              name, author, version, date, Blender version, biome list
├── biomes/
│   ├── Forest Floor.rafbiome
│   └── Forest Floor.png
└── assets/
    ├── assets.blend       all instance objects/collections, materials, packed textures (marked as assets)
    └── textures/          Texture Mask images
```

Opening `assets.blend` directly shows "Library file, loading empty scene": the data is there but not linked to a scene (see the *Blender File* view of the Outliner). This is expected.

### 11.4 Selling packs
Packs are plain zip files with no copy protection. The free add-on's licence does not cover your packs — they are your own content, and you choose their licence.

## 12. Preferences reference

| Section | Contents |
|---|---|
| **Scatter Library** | Default asset library for Open Library. |
| **Biome Library** | Install Pack…, Export Pack…, My Biomes / Imported, List / Thumbnails + Size, biome list or grid, Rename / Delete / Open Folder, details with Set Preview. |
| **Installed Packs** | One row per pack with Open Folder and Uninstall. |
| **Links** | Website, Instagram, YouTube (collapsed by default). |

## 13. Where files are stored

| What | Location (Windows example) |
|---|---|
| Saved biomes | `%APPDATA%\Blender Foundation\Blender\<version>\scripts\presets\raf_scatter\biomes\` |
| Installed packs | `%APPDATA%\Blender Foundation\Blender\<version>\scripts\presets\raf_scatter\packs\<pack name>\` |

On macOS / Linux the same folders are under Blender's user config folder (`~/Library/Application Support/Blender/<version>/…` or `~/.config/blender/<version>/…`). **Open Folder** in the preferences opens them. When you upgrade Blender and copy your previous settings, biomes and packs come along.

## 14. Tips & troubleshooting

- **"Stop painting first"** — some actions (like isolating systems) are blocked during a painting session.
- **Start Painting does nothing** — the system's curve is hidden in the viewport; unhide the system.
- **A loaded biome has empty instances** — the asset was neither in an asset library, a pack, nor the scene. Pick the instance again, or share the biome as a pack.
- **Slope / Vertex mask missing after loading or pasting into a Paint system** — those two masks work only in Procedural systems.
- **Edit Mode refused on a curve** — it is a Paint system's curve; use Start Painting.
- **Pack install says "not a RAF Scatter biome pack"** — the file has no `pack.json`; make sure you chose the `.rafpack` (or a zip that contains exactly one).
- **Assets do not show in the Asset Browser after install** — the pack was installed without the Asset Browser option, or Blender's preferences were not saved (auto-save is on by default).

## 15. FAQ

**Can I convert a Paint system to Procedural?** No. The type is fixed at creation; add a new system instead.

**Are painted points saved in a biome?** No, only settings. Paint systems load empty so you can paint them for the new ground.

**Does loading a biome replace my systems?** No, it adds its systems on top of the active ground.

**Can I edit a biome that came from a pack?** Not in place — load it, change it, and save it as your own biome.

**Does a pack need the add-on?** Yes, packs are installed and loaded with RAF Scatter.

## 16. Roadmap
- **Path Mode** — scatter along a path curve (next version).
- Blender 5.2 support.

---

# PART B — Notes for building the website

## B1. Suggested site map
1. **Home** — what it is, hero image/GIF of painting, key features (§1), download button (→ GitHub Releases, see B3), "Free" badge.
2. **Getting Started** — Requirements (§2), Installation (§3), Quick Start (§5).
3. **Concepts** — §4 with a simple diagram: Ground → Systems → Masks.
4. **User Guide**
   - The N-panel (§6)
   - Paint Mode (§7)
   - Procedural Mode (§6.4)
   - Instances & Scatter Library (§6.3–6.4, §9)
   - Masks (§8)
5. **Biomes** (§10)
6. **Biome Packs** — Installing (§11.1), Creating (§11.2), Pack format (§11.3), Selling (§11.4).
7. **Preferences** (§12) and **File Locations** (§13).
8. **Troubleshooting & FAQ** (§14–15).
9. **Changelog / Roadmap** (§16).
10. **Biome Store** (optional, later) — the place to list paid packs.

## B2. Screenshots / GIFs to capture
- N-panel overview with a ground, two systems, and the Masks section open.
- Painting session: brush toolbar, ring cursor, HUD (GIF).
- Brush pie (Alt+Shift+W).
- Procedural Mode with instances.
- Each mask with Edge Blend on (before/after renders work well).
- Mask multi-select + Copy/Paste.
- Biome browser dialog (My Biomes and Imported).
- Preferences: Biome Library in List and Thumbnails, Installed Packs row.
- Install Pack file browser with the RAF Biome Installer panel.
- Export Biome Pack dialog.

## B3. Facts that must stay exact
- UI names: **Paint Mode**, **Procedural Mode**, **Target Ground**, **Scatter System**, **Masks**, **Use Instances**, **Open Library**, **Start Painting / Stop Painting**, **Save Biome Preset**, **Load Biome**, **Install Pack…**, **Export Pack…**, **My Biomes / Imported**, **RAF Biome Installer**. Never call Paint Mode "Manual Mode". The filters are **Masks** (renamed from "Effectors" after 0.1.0 testing); never call them "Effectors" or "layers".
- File extensions: **`.rafbiome`** (one biome), **`.rafpack`** (pack).
- Supported Blender: **5.0+, tested 5.0 and 5.1; 5.2 not yet**.
- Slope Mask and Vertex Mask are **Procedural only**.
- Painted points are **not** stored in biomes.
- Website: **https://raf-scatter-docs.vercel.app/** — used as the add-on's Documentation link (`bl_info["doc_url"]`) and the Preferences **Website** button (`_LINKS` in `preferences.py`, with Instagram and YouTube).
- Source code: **https://github.com/rafpictures-studios/raf-scatter** (public repo; link it in the footer next to Instagram and YouTube).
- Download: **https://github.com/rafpictures-studios/raf-scatter/releases** — every Download button points here; the file is `raf_scatter.zip`. Never link the repo's "Download ZIP".
- Licence: not decided yet — do not state one on the site.

## B4. Tone & style
- Short, task-first pages ("Click **Use Instances**, then…"). Bold UI names exactly as in Blender.
- One screenshot per step where possible.
- Keep the language simple; many users are artists, not developers.
