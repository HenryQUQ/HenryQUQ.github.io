# Chenyuan Qu — personal homepage

## Visual direction

A name, a short introduction and a small stack of prints on warm white paper. The Henry Qu lettering, the pen stroke beneath Henry and the little drawing of Birmingham belong to the same page. Keep room around them. The photographs and experiments supply the rest of the colour.

## Reading order

1. Open with the full name and Henry’s own introduction. Give visitors direct access to email, GitHub, Google Scholar and LinkedIn. The first print is the street portrait. Show the city and its local time beside the link to the work.
2. Keep the three project names visible. On desktop the project sits to the left of its story. On small screens the explanation comes first. Keep the project status visible and use a native disclosure for Henry’s contribution and the qualified results.
3. Link directly to the papers from the Research heading. Lead with the egret from VisualSplit, then let the visitor look around the 360+x museum. Follow with the illustrated publication list.
4. Place a second photograph next to the biography. Keep experience and education together in one disclosure. Give three updates space on the page, with earlier entries available below them.
5. Close with the personal address, profile links, other email addresses and a return to the top.

## Details

- Use Newsreader for names and headings and DM Sans for reading. The wordmark, skyline, egret and paper plane are original SVG paths. Use the same wordmark in the header, mobile menu and footer.
- The light surfaces are warm white `#faf9f6` and stone `#f0efe9`. Pen marks and the contact section use blue `#2346a3`. The panorama uses `#111a1c`. The fixed navigation follows the surface beneath it. Keep enough room above anchor destinations for the compact header.
- Set the maximum content width to 1180 pixels. Stack project content below 1000 pixels and switch to a mobile menu below 760. Keep the invitation to explore visible on short phones.
- The print stack starts still. A click or horizontal swipe turns a print. Arrow keys, Home, End and dedicated controls also work. The optional slide show pauses offscreen and in background tabs. A pointer over the third print shifts the lettering and portrait independently.
- Use the local time in Birmingham for the hands of Old Joe and the adjacent time. Update both together on minute boundaries and on return to the page. The drawing and place name remain available without scripting.
- Keep the [small discoveries](easter-eggs.md) within the space already reserved for the drawings. They should never interrupt navigation, take focus away from the reader or move the text. The four interactive drawings use ordinary buttons. Keep them still for readers who prefer reduced motion.
- Respect reduced motion throughout. Keep disclosures, figures, citations, credits, shared paper links and the static export usable without JavaScript. Keep fonts and images local to the export and support a project base path.

## Voice and sources

Write in the first person with short, concrete examples. The date on the exhibition poster is something the visitor can actually change. The egret’s feet, the bridge in the valley and the flying disc are details readers can inspect in the published experiments. Keep the measured results and their qualifications together. See [sources](sources.md) for the scope of each claim.

## Verification

Run lint, strict typechecking, a production export and the browser suite. Check desktop, tablet and mobile screenshots, including short phones. Test keyboard and touch navigation, optional playback, the local clock, the poster editor, shared paper URLs, citations, the panorama, disabled scripting and reduced motion.

## Project visuals

Nexus uses the product's own Campaigns and content-scheduling previews and logo, arranged on a pale blue field. These are the publicly served feature images from the supplied Nexus site, selected after inspecting the authenticated workspace. COMPaD is a working poster canvas with three original compositions and independent editable lettering and photographic layers. The artwork remains labelled as an interactive concept.

### VisualSplit, through actual examples

Visual thesis: a photographic study on warm paper, with a large before-and-after image and small, tangible visual ingredients beside it.

Content plan: introduce VisualSplit in one sentence, then let three published examples explain colour editing, relighting and reconstruction. Start with the white-to-red egret, show the edited colour map beside it, and let the reader compare the actual result. A mountain scene demonstrates three published lighting choices; the dog reconstruction shows the actual edge map, colour map and brightness histogram. Keep the lower-resolution reconstruction honest, and link to the source rather than expanding the section into a methods report.

Interaction thesis: a draggable comparison reveals the result directly beneath the original; three quiet manual tabs change the story, and the lighting choices swap real published outputs. Keep the tabs reachable while reading, and bring the new image into view when switching from the lower notes; the divider eases back to its starting point for the new example. Use brief entry fades only when motion is allowed. No timed cycling, synthetic filters or live-inference claims. Preserve the full source images, including their framing, with a readable static comparison before hydration and without JavaScript. The comparison is capped to the viewport height on short screens.

### An immersive 360+x band

The scene sits in a full-width night band: a 2.4 : 1 frame at the container width (4 : 3 and edge to edge on phones), with the credit, title, description and “Explore 360+x” below it. The camera starts at the centre of the panorama; wide frames keep a ~100° horizontal field of view so the edges do not stretch. Keep only a discreet drag hint and reset control over the image. While the renderer loads, a hairline progress line runs along the bottom and the still photograph stays visible; the view then cross-fades in. Mouse dragging and arrow keys turn the view, a flick glides briefly to a stop, Home resets it, and vertical touch gestures keep the page scrollable. Load the renderer near the viewport, render only on interaction or resize, and retain a full-frame still image, without the drag hint, when JavaScript or WebGL is unavailable.

### An illustrated reading list

Visual thesis: four generous, image-led reading entries on the same warm paper, with a distinctive visual for each study and quiet rules between them. An opened entry lifts onto a slightly raised sheet, and its overview figure is mounted on a paper mat.

Content plan: show a recognisable example before opening a paper—VisualSplit colour editing, DIFF street imagery and segmentation labels, a 360+x scene, and a real MeD noisy/denoised pair. Keep the short plain-language titles, authorship and citations; the site owner's name is set in ink within author lists. Opening an entry brings its original overview figure directly into view beside the reading, with posters and presentations still available below.

Interaction thesis: hover or keyboard focus gently reveals the paired image; the panorama preview shifts across the scene. Opening a native disclosure exposes more visual detail. Use no automatic loop, no nested controls inside the summary, and no invented research results. Reduced motion retains a clear static comparison, and the list remains useful without JavaScript. Mobile gives each image a full-width 2 : 1 position above its title.

### Direct editing

The work selector opens on COMPaD. Its three poster designs cycle within the canvas, with a small progress control beside the invitation to edit and no timing labels. Hold the poster while hovered, offscreen, on a different work tab or in a hidden browser tab; manual design selection, focus and editing stop rotation until explicitly resumed. Respect reduced motion by starting paused. Preserve each design's edits and undo history through every rotation. A new design is laid down in one motion; only a paper colour chosen by the reader fades, so lettering never flashes against the previous paper.

Let the posters demonstrate the idea before the controls do. In bloom pairs oversized lettering with a photographic specimen and a field-guide hierarchy. Form & space uses cobalt, an aluminium ribbon sculpture, and contrasting display type. City in flux sets acid-yellow lettering against a tightly cropped architectural photograph. Small edition marks, captions and rules make each composition feel like a considered printed piece. Concept copy belongs in `src/data/compad-designs.ts`, separate from career facts.

The inspector follows the selected object, with the name of the selected layer above its controls. Every word on the poster is editable. Text exposes wording and typography; the photograph exposes scale, rotation, opacity and flip. Selection outlines, corner brackets and drag feedback explain the action; undo/redo and layer ordering make experimentation reversible. Each design retains its own edits and undo history while switching in the current page session. On phones, place the larger poster above a compact inspector with room for touch controls.
