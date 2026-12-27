# RAF Scatter — Website Documentation Guide

> **Purpose of this file.** This is the knowledge source for building the RAF Scatter documentation website. Part A is the user-facing documentation content (write the website pages from it). Part B is guidance for whoever builds the site: page structure, screenshots to capture, and facts that must not be changed.
>
> Product facts in this file match RAF Scatter **0.2.1** as tested in Blender 4.5, 5.0, 5.1 and 5.2. Author: **Rizki Alfajri** (RAF Pictures). Release model: **free add-on**; biome packs can be shared or sold separately.

---

# PART A — Documentation content

## 1. What is RAF Scatter?

RAF Scatter is an ecosystem scattering toolkit for Blender. It places plants, rocks and any other objects on a surface ("ground"), with three ways of working:

- **Paint Mode** — paint the scatter by hand with brushes, directly on the ground.
- **Procedural Mode** — let RAF Scatter distribute points automatically over the whole ground, then shape the result with masks.

- **Path Mode**. Draw a curve or copy selected mesh edges to place details along a surface.

Everything lives in one N-panel tab. Setups can be saved as **biomes** (reusable ecosystem presets) and shared as **biome packs** (`.rafpack`) that carry their own assets, so another user can load them without your asset library.

Key features:
- Paint with brushes, distribute points procedurally or place objects along paths.
- Instancing from any object or collection, with random scale, rotation and offset.
- Stackable **masks**: Texture, Position, Slope, Proximity, Vertex Group and baked Ambient Occlusion, most with an optional Edge Blend.
- **Wind animation** for the instances, with Reset and Copy / Paste between systems.
- A **colour tag** per scatter system, random and distinct, editable.
- Random seed button on every Seed value.
- Alt-click isolate for systems and masks, Outliner-style multi-select and copy/paste for masks.
- **Biomes:** save every scatter system of a ground as one preset with a thumbnail, load it onto any other ground.
- **Biome packs:** export biomes plus all their meshes, materials and textures into one file; install packs with one click.
- **Make Local** to prepare a `.blend` for sharing, and **Clean Up** to remove unused scatter assets.
- Progress bars for long tasks (AO bake, biome load).
- Integration with Blender's Asset Browser ("Scatter Library").

## 2. Requirements

- **Blender 4.5 or newer** (tested on 4.5 LTS, 5.0, 5.1 and 5.2 LTS).
- Windows, macOS and Linux.

## 3. Installation

1. Download `raf_scatter.zip` from the [RAF Scatter download page](https://rafpictures.vercel.app/raf-scatter.html). Do not unzip it. (GitHub's green **Code > Download ZIP** button is not an installable add-on — it wraps the files in a `raf-scatter-main` folder.)
2. In Blender: **Edit > Preferences > Add-ons**, click the drop-down arrow at the top right, choose **Install from Disk…**, and select the zip.
3. Enable **RAF Scatter** in the list.
4. In the 3D Viewport press **N** and open the **RAF Scatter** tab.

Disable any earlier Free or Pro test build before installing.

Updating: install the new zip the same way; your saved biomes and installed packs stay where they are (they live in your Blender user folder, not inside the add-on).

### Path Mode

1. Register a mesh as **Target Ground**. Choose **Add Scatter System > Path** and click **Create Path**. Pen starts automatically. Place points on the surface or switch to Draw for a new freehand path.
2. Press **Alt + Shift + W** for Pen, Draw, Tweak or Exit. Reopen an existing path with **Edit Path**. In Tweak, Shift-drag to box-select points on the active path.
3. Choose **Even** for regularly spaced details. Pick **Stitch** (Straight, Cross, Double or Feather), **Bolt** (Hex or Round, with optional **Use Rings**) or **Custom Geometry**. For a custom object, choose **Geometry** and adjust **Shape > Scale** and **Rotate** to orient the object along the path. For stitching, assign a material before adding the `stitchUV` Attribute node.
4. Choose **Random** for scattered assets along a curve. Click **Use Instances** once to enable scatter instances. The button gives way to **Open Library** and **Preferences**. Adjust **Scale Min**, **Scale Max** and **Rotate Max** for variation. **Reset** keeps instances enabled and retains the selected source. Wind is available in Random. Even has no Wind control.

**Mirror** uses the Target Ground’s local axes. Click one axis or Shift-click to combine axes. Pen and Draw set defaults for new paths. Tweak edits the active path.

**From selected edges** — Enter Edit Mode on one registered ground and select an unbranched chain or loop. Choose **Add Scatter System > Path (from selected edge)**. Each connected chain becomes an editable path in Tweak. Closed loops stay closed. This is a one-time copy. The mesh stays unchanged and later mesh edits do not update the path.

## 4. Core concepts

The workflow always follows the same chain: **Target Ground → Scatter System → Masks**.

| Term | Meaning |
|---|---|
| **Target Ground** | The mesh the scatter sits on. Every scatter system belongs to one ground. One mesh can be one ground only. |
| **Scatter System** | One layer of scattered points + instances on a ground (for example "grass", "rocks"). Its type (Paint, Procedural or Path) is fixed when it is created. |
| **Instances** | The object or collection that is placed on every point. |
| **Mask** | A filter in a system's stack that removes or keeps points (by texture, height, slope, distance, a painted vertex group, or baked ambient occlusion). Masks stack; the newest is on top. |
| **Animation** | Movement added to a system's instances, below its masks. Today: **Wind**. |
| **Biome** | A saved preset of *all* scatter systems of one ground (settings, instances, masks, seeds). |
| **Biome Pack** | A `.rafpack` file that bundles one or more biomes together with their assets, for sharing. |

New systems are named automatically (`paintScatter_01`, `proceduralScatter_01`) and are renamed to `<instance name>_scatter` when you pick an instance — unless you typed your own name, which is never overwritten.

## 5. Quick start

1. **Add a ground.** Select your terrain mesh (it shows the orange outline) and click **Add Selected as Ground** (or **Add Ground** and pick it from the list).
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
- **Add Selected as Ground** adds every **selected** mesh (the ones with the orange outline) as a ground; with several selected, the active one becomes the active ground. An object that is only active (no outline) is ignored, and meshes that are already a ground are skipped.
- Renaming the ground object (Outliner or anywhere else) renames it in the panel too.
- Removing a ground also removes every scatter system and mask built on it (you are asked to confirm). The ground mesh itself and your assets are never deleted.
- **Deleting the ground object** (X / Delete in the viewport or the Outliner) asks first: *"Terrain" is a RAF Scatter Target Ground. Deleting it also removes N scatter system(s) and N mask(s).* If the object is deleted another way (a menu or a script), its scatter systems are cleaned up automatically and a message says so. Ctrl+Z brings everything back.

### 6.2 Scatter System
- List of the systems of the active ground. Click to select; double-click to rename.
- Each system has a **colour tag** (the square in front of its name). New systems get a random colour no other system of the ground has (colours repeat only after 12 systems); click the square to pick your own.
- Eye / camera icons: viewport / render visibility. **Alt-click** an icon to **isolate** that system (hide all others); Alt-click again to show all.
- Side column: **+** Add (Paint / Procedural / Path), **−** Remove, **Duplicate**, then **Biomes** (opens the biome browser) and **Biome Settings** (opens the add-on preferences).
- A new system is placed in the same collection as its ground.
- **Materials follow the instances:** once a system has instances, its curve gets their materials (one slot per different material; one slot when every object shares the same material). Select the scatter curve and edit the materials in the Material tab, no need to find the hidden instance objects. Changing the instance updates the slots.
- While a biome loads, a progress bar (*Loading Forest… 40%*) sits above the list.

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
- **Copy Selected / Paste:** copy one or more masks (with all values) and paste them on top of **another** system's stack — also across grounds. Paste is greyed out in the system the masks were copied from. Slope and Vertex masks are skipped when pasting into a Paint system.
- Eye / camera icons toggle the mask; **Alt-click** isolates it.

See §8 for every mask.

### 6.6 Animation
Collapsed by default, below Masks (header *Animation*, or *Animation (Wind)* while the wind is on).
- **Wind** toggle — animates the instances with wind; click again to turn it off. Next to it: **Reset** (every wind setting back to its default), **Copy** and **Paste** — copy the wind settings of one system and paste them into another so both move the same (Paste turns the wind on there if needed; it is greyed in the system you copied from). Needs instances: without **Use Instances** the button is greyed and says *Turn on Use Instances first*.
- Settings while on: **Speed** (20), **Power** (0.2), **Scale** (1), **Distortion** (10), **Switch Direction** (off); none of them goes below 0.
- Wind locks **Random Rotation** at zero. **Align Surface** keeps its setting.
- Works in Paint, Procedural and Path Random. Wind settings for Paint and Procedural are saved in biomes and kept by Duplicate. Play the timeline to see it.

## 7. Paint Mode in depth

### 7.1 Painting session
Click **Start Painting**. RAF Scatter prepares the viewport:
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
A Paint system's curve **cannot be opened in Edit Mode or Sculpt Mode**. Paint it with **Start Painting**; RAF Scatter shows a short message if you try another way.

## 8. Masks

Add masks with **+** in the Masks section. Each has an **Invert** option, and most have an optional **Edge Blend** that breaks up the mask border with noise (Mode, Value, Seed, Scale, Detail, Roughness).

| Mask | Filters by | Main settings | Available in |
|---|---|---|---|
| **Texture Mask** | A procedural or image texture | Type: **Noise / Voronoi / Wave / Image**; Invert Color, Level, Scale, Detail, Roughness, Seed (per type); Image + Scale UV for Image; Wave adds Across, Distortion, Distortion Scale, Offset | Paint & Procedural |
| **Position Mask** | Height / position on an axis | Axis, Position, Level, Invert, Edge Blend | Paint & Procedural |
| **Slope Mask** | Surface steepness | Position, Rotate X, Rotate Y, Invert, Edge Blend | Procedural only |
| **Proximity Mask** | Distance to an object or collection | Object / Collection target, Distance, Invert, Edge Blend | Paint & Procedural |
| **Vertex Mask** | A painted vertex group on the ground | **Paint New** (Start Paint opens Weight Paint on the ground) or **Existing Group**; Invert, Edge Blend | Procedural only |
| **AO Mask** | Ambient occlusion baked on the ground (crevices, corners, under objects) | **Bake AO** first; then Radius, Invert (**on** by default: the scatter keeps to the occluded places); **Re-bake AO** | Paint & Procedural |

**AO Mask — baking.** A new AO Mask shows a short note and a **Bake AO** button instead of its settings. Bake AO bakes the ambient occlusion of the Target Ground; a progress bar (*Baking AO… 45%*) replaces the button while it runs, and **Esc** cancels and leaves the previous bake untouched. When the bake succeeds the settings appear: **Radius** and **Invert** (on by default). Every AO Mask on the same ground uses the same bake; use **Re-bake AO** after editing the ground or the objects on it. Bake in Object Mode; your render settings are not changed.

Every **Seed** value in the panel has a dice button that rolls a new random seed. New systems, instances and masks start with a random seed so two of them never look identical.

## 8b. Node groups and sharing .blend files

A file made with RAF Scatter needs the add-on to open correctly; on any computer that has RAF Scatter installed it simply opens.

### Share a Blender file

1. In **3D Viewport > N > RAF Scatter**, click the **link icon** in the panel header.
2. In **Make Scatter Resources Local**, leave **Include Instance Assets** checked when sharing the file. This includes the scatter objects, collections, materials and textures Blender can pack. Enable **Show All Inputs in Modifiers** if the recipient needs to adjust them from Blender's modifier panel.
3. Click **Make Local**, review any warning about external files, then save the `.blend`.

To include new scatter resources automatically in a file already prepared this way, enable **Auto Make Local** in **Preferences > Add-ons > RAF Scatter > File Portability**.

### Clean up unused scatter assets

1. In **Object Mode**, click the **broom icon** next to Make Local in the RAF Scatter header.
2. Review the preview of unused objects, collections, and unshared resources from **SCATTER**. After Make Local, the dialog also shows any unused library links it can remove.
3. Click **Clean Up**, then save the file. Assets and resources still in use are kept. Source files stay on disk.

## 9. Scatter Library (Asset Browser)

**Open Library** opens Blender's Asset Browser filtered to objects and collections. Select one asset and click **Import Selected Asset** in the RAF Scatter side panel to use it as the system's instance; select several to import them as one collection (you are asked for a name; the common start of the asset names is suggested, e.g. `shrub_01`). Imported assets go into a hidden **SCATTER** collection; assets imported together live only inside their own collection there (`SCATTER > shrub_01`), also when one of them was imported on its own before. An asset that is already in the file — imported before, or brought in by loading a biome or a pack — is **reused** instead of imported again, so no `.001` copies pile up. Assets of the **Current File** library are used directly.

Set which library opens by default in **Preferences > RAF Scatter > Scatter Library**. Register your own libraries in **Preferences > File Paths > Asset Libraries**.

## 10. Biomes

A biome stores **all scatter systems of one ground**: their type, distribution values, instances, masks, seeds and visibility. Painted points are not stored — Paint systems load with their settings and an empty canvas.

### 10.1 Biome browser
Click the **Biomes** button (the biome logo: three rounded squares and a green leaf) in the Scatter System side column. The same logo marks the Biome Library in the Preferences and the RAF Biome Installer.
- **Save Biome Preset** — with the **Biome Settings** button (gear) next to it, which opens the preferences. Enter a name; an existing name is overwritten. **Capture viewport as preview** (on by default) renders the 3D viewport — without grid, gizmos or UI — as the biome's square thumbnail, so frame your view first. If the capture is not possible the biome is still saved with the default icon.
- **My Biomes / Imported** drop-down — your own biomes or biomes from installed packs.
- Click the preview to pick a biome; its info (pack, system count, dates) shows below.
- **Load Biome** adds its systems on top of the active ground, one system after the other with a progress bar above the Scatter System list (*Loading Forest… 40%*). **Esc** stops after the current system; the systems loaded so far stay. One load is one undo step.

Instances are found again automatically: assets from an asset library are re-imported from that library; assets from a pack come from the pack; other objects are matched by name in the scene. Anything that cannot be found is reported and left empty.

### 10.2 Managing biomes (Preferences)
**Edit > Preferences > Add-ons > RAF Scatter > Biome Library**, or the **Biome Settings** button in the N-panel.
- **My Biomes / Imported** drop-down above the list: your own biomes (with the save date) or the biomes of installed packs (with the pack name).
- My Biomes: **Rename**, **Delete**, **Open Folder**; **Set Preview** picks a .png/.jpg as the thumbnail, **Capture** re-captures it from the 3D viewport. Thumbnails are always centre-cropped to 1:1 and stored as PNG (max 512 px).
- Imported biomes are read-only (uninstall the pack instead); **Open Folder** opens the selected biome's pack folder.
- Details: preview, system counts, created/modified dates, file location.

## 11. Biome Packs (`.rafpack`)

A biome pack is one file that contains biomes **and everything they need**: the instance meshes, materials and textures (packed), plus Texture Mask images. The person who installs it does not need your asset library.

### 11.1 Installing a pack (users)
1. **Preferences > RAF Scatter > Biome Library > Install Pack…**
2. Choose a `.rafpack` file — or the `.zip` you downloaded, if it contains one `.rafpack`.
3. The **RAF Biome Installer** panel on the right shows the pack name, version, author, number of biomes and size, and warns if an older version will be replaced.
4. The pack's assets are not added to the Asset Browser: loading one of its biomes brings the instances straight into the scene.
5. Click **Install Pack**. Its biomes appear in the Biome Library under **Imported**.

**Installed Packs** lists every pack in one row: name · version · author · biome count, with **Open Folder** and **Uninstall**. Uninstall removes the pack and its biomes (and the Asset Browser entry an older version added).

### 11.2 Creating a pack (creators)
1. Save your biomes first (biome browser → Save Biome Preset), each with a preview (Preferences → Set Preview).
2. **Preferences > RAF Scatter > Biome Library > Export Pack…**
3. Fill in **Name**, **Author** (remembered), **Version**, tick the biomes to include, click **Export…**, choose where to save the `.rafpack`.
4. RAF Scatter gathers every asset the biomes use, with their materials and textures, into the pack. Blender waits a moment while it works; your open file is not changed.
5. Assets or images that could not be found are listed as "not included".

**Only include assets you have the right to share.** Packs never contain file paths from your computer.

### 11.4 Selling packs
Packs have no copy protection. The free add-on's licence does not cover your packs — they are your own content, and you choose their licence.

## 12. Preferences reference

| Section | Contents |
|---|---|
| **Scatter Library** | Default asset library for Open Library. |
| **Biome Library** | Install Pack…, Export Pack…, My Biomes / Imported drop-down, biome list, Rename / Delete / Open Folder, details with Set Preview and Capture. |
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
- **AO Mask shows Bake AO again after loading a biome** — the bake belongs to a ground; a biome loaded onto another ground needs its own bake.
- **All points vanish after adding an AO Mask** — the ground is not baked yet; click **Bake AO**.
- **Missing textures or scatter on another computer**. Run **Make Local** with **Include Instance Assets** enabled, check the warnings and save the file before sending.
- **AO bake failed** — switch to Object Mode, make sure the ground is visible, and that Cycles is enabled in the add-ons.
- **Edit Mode or Sculpt Mode refused on a curve** — it is a Paint system's curve; use Start Painting.
- **Pack install says "not a RAF Scatter biome pack"** — make sure you chose the `.rafpack` file (or a downloaded `.zip` that contains exactly one).

## 15. FAQ

**Can I convert a Paint system to Procedural?** No. The type is fixed at creation; add a new system instead.

**Are painted points saved in a biome?** No, only settings. Paint systems load empty so you can paint them for the new ground.

**Does loading a biome replace my systems?** No, it adds its systems on top of the active ground.

**Can I edit a biome that came from a pack?** Not in place — load it, change it, and save it as your own biome.

**Does a pack need the add-on?** Yes, packs are installed and loaded with RAF Scatter.

## 16. Changelog & Roadmap

**0.2.1** (25 Dec 2026)
- One free installer includes **Paint**, **Procedural**, and **Path Mode**.
- **Path Mode.** Use **Pen**, **Draw**, or **Tweak**, or copy selected mesh edges into a path. Place instances, stitches, or bolts, and mirror paths across multiple axes.
- **Path distribution.** New systems start in **Random (Scatter)** with **Scale Min**, **Scale Max**, and **Rotate Max**. **Use Instances** gives way to **Open Library** and **Preferences** after activation. **Even** offers **Hex** and **Round** bolts.
- **Edit Path** follows your custom viewport navigation shortcuts.
- **Paint Mode** hides Blender's tool settings during painting and updates the HUD to match the active brush.
- **Procedural Mode** keeps **Target Ground** hidden in the modifier controls.
- **Make Local** can include instance assets, materials, and packable textures. Enable **Auto Make Local** to include new scatter resources in files already prepared for sharing.
- **Clean Up** previews unused scatter assets and can remove empty library links after **Make Local**. Shared resources and source files are kept.
- The **Website** button in Preferences opens RAF Pictures.

Installation verified on Blender 4.5.1 LTS, 5.1.0, and 5.2.0 LTS.

[View the GitHub release](https://github.com/rafpictures-studios/raf-scatter/releases/tag/v0.2.1).

**0.2.0**
- Path Mode adds Even and Random distribution, Mirror and selected-edge conversion. Wind preserves Align Surface.

**0.1.4** (31 Oct 2026)
- The add-on preferences show when a newer RAF Scatter is available, with a Download button (checks about once a day, only with Allow Online Access on).
- Pack biomes load every instance with its own mesh.
- Pack biomes reuse one material for every instance that shares it, no more `.001` copies.
- Nothing a biome or the Scatter Library brings into the scene is marked as an asset.
- **Import Selected** always closes the Asset Browser window, also with several assets selected.
- Several assets from different files import together.
- Renaming a ground object in the Outliner renames the Target Ground in the panel, also after opening a saved file.

**0.1.3** (25 Oct 2026)
- AO Mask with a Bake AO step and progress bar; Wind animation with Reset / Copy / Paste; colour tags for systems.
- **Make Local** for sharing a file, and **Clean Up** for removing unused scatter assets.
- Biome load with a progress bar; Delete Target Ground confirmation; Add Selected as Ground uses every selected mesh.
- Packs no longer touch the Asset Browser: their assets come in as instances when a biome loads; Open Library reuses assets already in the file and keeps assets imported together in one collection.
- Biome Library back to the My Biomes / Imported drop-down with a list; new biome logo.
- Scatter curves take the materials of their instances; more reliable scatter brushes; Paint system curves cannot be opened in Edit Mode or Sculpt Mode.

**0.1.2** (17 Oct 2026)
- Ground names follow the object name; biome thumbnails captured from the viewport and cropped to 1:1.

**0.1.1** (16 Oct 2026)
- Blender 4.5 to 5.2 support; ring cursor size fixed on 4.x.

**0.1.0** (16 Oct 2026)
- First public release.

Roadmap:
- More animations next to Wind.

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
   - Path Mode
   - Instances & Scatter Library (§6.3–6.4, §9)
   - Masks (§8)
5. **Biomes** (§10)
6. **Biome Packs** — Installing (§11.1), Creating (§11.2), Selling (§11.4).
7. **Preferences** (§12) and **File Locations** (§13).
8. **Troubleshooting & FAQ** (§14–15).
9. **Changelog / Roadmap** (§16).
- User Guide also gets **Animation** (§6.6) and **Sharing .blend files** (§8b).
10. **Biome Store** (optional, later) — the place to list paid packs.

## B2. Screenshots / GIFs to capture
- Path Mode: Create Path, the Path Tools pie, Even with Stitch selected, Random with object instances, and Mirror in Tweak.
- N-panel overview with a ground, two systems, and the Masks section open.
- Painting session: brush toolbar, ring cursor, HUD (GIF).
- Brush pie (Alt+Shift+W).
- Procedural Mode with instances.
- Each mask with Edge Blend on (before/after renders work well).
- Mask multi-select + Copy/Paste.
- Biome browser dialog (My Biomes and Imported).
- Preferences: Biome Library with the My Biomes / Imported drop-down, Installed Packs row.
- Install Pack file browser with the RAF Biome Installer panel.
- Delete Target Ground confirmation (press X on a ground).
- AO bake progress bar in the Masks section.
- Biome load progress bar above the Scatter System list.
- Wind on: Animation section with its settings and the locked Random Rotation and available Align Surface; a short looping GIF of grass in the wind.
- Make Local and Clean Up dialogs (link and broom icons in the panel header).
- AO Mask before (Bake AO button) and after the bake (settings), with a render of the result.
- Export Biome Pack dialog.

## B3. Facts that must stay exact
- UI names: **Paint Mode**, **Procedural Mode**, **Target Ground**, **Scatter System**, **Masks**, **Use Instances**, **Open Library**, **Start Painting / Stop Painting**, **Save Biome Preset**, **Load Biome**, **Install Pack…**, **Export Pack…**, **My Biomes / Imported**, **RAF Biome Installer**. Never call Paint Mode "Manual Mode". The filters are **Masks** (renamed from "Effectors" after 0.1.0 testing); never call them "Effectors" or "layers".
- The animation is named **Wind** (section **Animation**); while it is on, Random Rotation is 0 and Align Surface keeps its setting.
- File extensions: **`.rafbiome`** (one biome), **`.rafpack`** (pack).
- Supported Blender: **4.5+, tested on 4.5 LTS, 5.0, 5.1 and 5.2 LTS**.
- Slope Mask and Vertex Mask are **Procedural only**. AO Mask works in both modes and needs **Bake AO**.
- Painted points are **not** stored in biomes.
- Website: **https://raf-scatter-docs.vercel.app/** — used as the add-on's Documentation link. Preferences **Website** opens RAF Pictures.
- Source code: **https://github.com/rafpictures-studios/raf-scatter** (public repo; link it in the footer next to Instagram and YouTube).
- Download: **https://rafpictures.vercel.app/raf-scatter.html** — every Download button points here; the file is `raf_scatter.zip`. Never link the repo's "Download ZIP".
- Licence: not decided yet — do not state one on the site.

## B3b. Keep the kitchen closed
- Pages say **what the user sees and does**, never how RAF Scatter works inside: no attribute, node group, file or folder names inside packs, no render engine / sample / pass details, no word on linking, brush types, Essentials brushes, handlers or modes used under the hood.
- A restriction is stated as a plain fact for the user (e.g. *A Paint system's curve cannot be opened in Edit Mode or Sculpt Mode; paint it with Start Painting.*), without explaining the mechanism.
- The same applies to release notes and the README.

## B4. Tone & style
- Short, task-first pages ("Click **Use Instances**, then…"). Bold UI names exactly as in Blender.
- One screenshot per step where possible.
- Keep the language simple; many users are artists, not developers.
