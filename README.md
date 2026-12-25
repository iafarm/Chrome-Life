# CHROME LIFE

A cyberpunk life-simulation RPG built with HTML, CSS, and vanilla JavaScript ES modules.

## Run locally

No dependencies or build step are required. Serve the repository root with any static file server, for example:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Current implementation status

Task 1 foundation is implemented for review:

- responsive one-page application shell;
- documented Day 1 starting snapshot;
- character status, Credits, attributes, day/time, and current-location display;
- location navigation previews and placeholder activity cards;
- modular state, data, display-time derivations, UI, and entry-point files.

Gameplay systems are intentionally not wired yet. Travel, activities, NPC interactions, relationships, body-preset switching/adaptation, economy outcomes, and saving remain for later reviewed tasks.

## Project structure

```text
index.html
css/
  styles.css
js/
  main.js
  state.js
  ui.js
  data/
    character.js
    locations.js
  systems/
    time.js
```

See `GAME_DESIGN.md`, `GAME_SYSTEMS.md`, `TODO.md`, and `CLAUDE.md` for the design and implementation plan.
