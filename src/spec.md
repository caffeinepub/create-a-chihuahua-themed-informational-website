# Specification

## Summary
**Goal:** Replace the existing informational Chihuahua single-page site with a game-first single-page experience titled “The Great North American Chi‑Venture”, featuring North America-only travel, a look-around scene viewer, scavenging/inventory, and survival meters.

**Planned changes:**
- Update above-the-fold content to be game-focused (title, short premise, clear instructions, Start/Continue) and remove breed-care informational framing.
- Revise TopNav and page sections to match the game layout with smooth-scrolling anchors and a responsive mobile menu (Play, How to Play, Locations/Map, Inventory, Codex).
- Implement “Paw-sitioning” map UI to select exactly five locations (Central Park NYC; Banff National Park; Parque México; Carmel Beach; Key West) and update current location state + hidden collectible visibility.
- Add a 2D panoramic “look around” viewer for each location with 360° horizontal panning via mouse/touch drag and keyboard controls (documented in How to Play), with descriptive alt text.
- Add core action loop (Sniff, Dig, Beg) with turn-result log, item finding, and “Doggy Bag” inventory that persists for the session and can be reset via Restart/New Game.
- Add Energy and Hydration meters (always visible) that decrease with travel/actions, can be restored by safe items/water sources, and trigger a failure state at zero with restart.
- Implement item database with strict safe vs danger rules; danger items show “Leave It!” warning, apply an Energy penalty, and are not treated as restorative consumables.
- Implement NPC encounters as turn outcomes: The Tourist (may drop plain popcorn), The Mean Squirrel (failed chase can drain energy), The Vet (rare, restores Energy and Hydration to full).
- Add in-app guide content describing the five locations’ look & feel and hidden collectible, plus a fixed example turn for Banff demonstrating arrival, look-around, safe snack, and avoiding a danger item.
- Update SEO/document metadata and on-page heading structure to match the new game, maintaining a single H1 and semantic heading order.
- Ensure accessibility: keyboard-operable navigation and gameplay actions, keyboard look-around controls, focus-visible states, and descriptive alt text for non-decorative imagery.

**User-visible outcome:** Users land on a playable, self-contained single-page 2D exploration game where they can start/restart, travel across five North American hotspots via a map selector, look around scenes, perform Sniff/Dig/Beg actions to encounter items and NPCs, manage Energy/Hydration, and read clear How-to-Play and location/codex guidance.
