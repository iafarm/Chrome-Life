# CHROME LIFE — Project TODO

> **Status:** Task 1 foundation implemented for review  
> **Established:** 2026-12-25  
> **Companions:** [GAME_DESIGN.md](GAME_DESIGN.md) · [GAME_SYSTEMS.md](GAME_SYSTEMS.md) · [CLAUDE.md](CLAUDE.md)

Prototype defaults (PD) below are minimum implementation decisions, not final balance. Task 1 foundation code is implemented; later gameplay systems begin only after owner review and explicit go-ahead.

---

## Phase 0 — Documentation and prototype decisions

- [x] Establish confirmed concept and constraints
- [x] Define provisional MVP scope and parameters PROP-01…PROP-17
- [x] Resolve B-01 time boundaries/day rollover with PD-TIME
- [x] Resolve B-02 location/NPC schedules with PD-SCHEDULE
- [x] Resolve B-03 activity catalog with PD-ACTIVITIES
- [x] Resolve B-04 starting state/progression with PD-PROGRESSION
- [x] Resolve B-05 preset acquisition/switching with PD-PRESETS
- [x] Resolve B-06 minimal adaptation/therapy with PD-ADAPTATION
- [x] Resolve B-07 five NPCs and Affinity/Trust interactions with PD-NPCS
- [x] Resolve B-08 one-page UI/presentation with PD-UI
- [x] Resolve B-09 one-slot LocalStorage autosave with PD-SAVE
- [x] Owner approved the PD defaults and explicitly authorized Task 1 implementation
- [ ] Owner reviews the Task 1 foundation before gameplay-system tasks begin

### Task 1 foundation checkpoint

- [x] Create `index.html` and responsive CSS single-page layout
- [x] Create one authoritative initial game-state module
- [x] Render top status bar with calendar, clock/period, current location, and Credits
- [x] Render location navigation previews without implementing travel
- [x] Render current-location panel and placeholder activity cards
- [x] Render protagonist status with Atlas placeholder, level/XP, attributes, and Credits
- [x] Separate entry point, state, location/character data, display-time derivations, and UI rendering
- [ ] Review Task 1 before implementing time advancement, travel, activities, NPCs, relationships, presets/adaptation, economy outcomes, or saving

## Phase 1 — First playable prototype implementation

### Foundation and UI shell

- [ ] Create `index.html` and CSS single-page layout
- [ ] Create one authoritative serializable game-state object
- [ ] Build status bar, location panel, protagonist panel, presets panel, save panel, NPC cards, and message log
- [ ] Use placeholder initials/descriptor tiles for presets and NPCs
- [ ] Implement disabled-action reasons and confirmation for preset switching/reset/new game

### Time, schedules, travel, and activities

- [ ] Implement Day 1 Monday start, derived weekday, 08:00–02:00 operational day, periods, and 30-minute advancement
- [ ] Implement 02:00 forced sleep and apartment Sleep/End Day transitions
- [ ] Implement apartment, corporation, clinic, and nightclub schedules
- [ ] Implement 30-minute travel validation
- [ ] Implement generic activity validation: full-duration fit, requirements, Credits, NPC presence, and daily flags
- [ ] Add apartment activities: Exercise, Study, Mirror Practice, Sleep
- [ ] Add corporation activities: Work Session, Training Session
- [ ] Add clinic activities: Consultation, Buy Preset, Switch Preset, Adaptation Therapy
- [ ] Add nightclub activities: Mingle, Dance Solo, Watch DJ Set

### Progression, presets, and adaptation

- [ ] Implement starting attributes 5/5/5/5, 100 Credits, 0 XP, derived level 1
- [ ] Implement attribute clamping 0–20 and XP thresholds 100/250/500/1,000 to level 5
- [ ] Implement Atlas owned/equipped; Aster 250 Credits; Vesper 600 Credits
- [ ] Implement permanent preset ownership and clinic-only purchase/switching
- [ ] Implement adaptation minutes per configuration, 720 minutes per level, cap level 5
- [ ] Implement opposite-switch surcharge of 50 Credits and 30 minutes per source-configuration level
- [ ] Implement Adaptation Therapy: 60 minutes, 50 Credits, −720 current-configuration minutes
- [ ] Verify preset switching retains attributes, Credits, XP/level, and relationships

### NPCs and relationships

- [ ] Add Mara Voss with clinic/weekend-nightclub schedule
- [ ] Add Jonah Reed with corporation/selected-night schedule
- [ ] Add Sasha Kline with nightly 21:00–02:00 nightclub schedule
- [ ] Add Theo Park with nightly 20:00–02:00 nightclub schedule
- [ ] Add Iris Vale with selected clinic/Saturday-night schedule
- [ ] Implement Talk, Compliment, Ask a Question, Share a Drink, and Dance Together
- [ ] Implement Affinity/Trust clamping 0–10 and once-per-day Compliment flags

### Saving

- [ ] Implement one LocalStorage key: `chrome-life-save-v1`
- [ ] Store `{ version: 1, savedAt, state }`
- [ ] Autosave after every completed action and end-of-day transition
- [ ] Implement Save Now, Load Saved Game, boot Continue/New Game, and confirmed Reset
- [ ] Ignore invalid/mismatched saves and initialize a new game

## Phase 2 — Prototype acceptance checks

- [ ] Start Day 1 Monday at 08:00 in the apartment with the documented starting state
- [ ] Travel and activities advance in 30-minute increments and obey all schedules
- [ ] Actions that would cross closing/02:00 are blocked without side effects
- [ ] Sleep and the 02:00 transition advance the operational day and reset compliment flags
- [ ] Corporation is unavailable on weekends; clinic/nightclub follow PD-SCHEDULE
- [ ] Work, training, apartment, clinic, and nightclub activities apply only their documented outcomes
- [ ] XP derives levels 1–5 at 0/100/250/500/1,000 XP
- [ ] Aster and Vesper can be bought only at the clinic for 250/600 Credits
- [ ] Switching replaces the complete preset and retains progression
- [ ] Opposite-configuration penalty follows pre-action source adaptation and is shown before confirmation
- [ ] Therapy reduces current-configuration adaptation by exactly one level when valid
- [ ] All five NPCs appear only in their schedule windows
- [ ] NPC interactions update Affinity/Trust exactly as documented
- [ ] Autosave/Load/Reset works through the single LocalStorage slot
- [ ] No NPC can be equipped as a protagonist preset
- [ ] UI remains coherent at desktop and narrow widths using placeholders

## Phase 3 — Later development (not first prototype)

- [ ] Playtest and tune PD durations, costs, rewards, thresholds, and adaptation rates
- [ ] Replace placeholder visuals only after an art-direction decision
- [ ] Consider additional locations (including bars), NPCs, presets, and activities
- [ ] Consider skills, reputation, advanced relationships/dating, and complex medical mechanics
- [ ] Consider narrative events, storyline/endings, audio, and broader device/browser support
- [ ] Consider save slots with versions/migration, cloud saving, import/export
- [ ] Consider mandatory shifts, promotions, performance, or deeper work/economy systems

## Standing rules

- [ ] PD values are prototype defaults; record tuning changes in GAME_DESIGN.md/GAME_SYSTEMS.md.
- [ ] Do not add future-scope systems to the first prototype without explicit promotion.
- [ ] Do not invent additional formulas, prices, activities, schedules, or NPC content during implementation.
- [ ] Keep protagonist progression independent of preset identity.
- [ ] Keep NPCs independent and never selectable as presets.
- [ ] Maintain all-adult original characters and the likeness-authorization gate.

---

## Remaining blockers

**None for the Task 1 foundation, which is implemented for review.**

The remaining gate before gameplay systems is owner review of Task 1 and explicit approval to proceed. Later tuning and content expansion are development tasks, not foundation blockers.
