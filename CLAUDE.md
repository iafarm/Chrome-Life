# CHROME LIFE — Working Instructions

Instructions for any AI assistant or developer working on this project. Read this file first in every new session.

## 1. Current status

- **CHROME LIFE** is a cyberpunk life-simulation RPG in a realistic futuristic physical world — not virtual reality.
- The adult protagonist lives in an apartment, works at a body-modification corporation, uses a clinic, and socializes at a nightclub.
- **Current status (2026-12-25): Task 1 foundation implemented for review; gameplay systems not yet implemented.**
- All nine former MVP blockers have been resolved as **prototype defaults (PD)**. Do not proceed beyond the Task 1 shell until the owner reviews it and authorizes the next gameplay task.

## 2. Required reading

1. [GAME_DESIGN.md](GAME_DESIGN.md) — confirmed decisions, PD prototype defaults, activity/NPC/UI/save tables.
2. [GAME_SYSTEMS.md](GAME_SYSTEMS.md) — execution order, time/schedule semantics, progression, preset/adaptation formulas, persistence, and architecture.
3. [TODO.md](TODO.md) — resolved blockers, first-prototype build tasks, acceptance checks, and later development.

Hierarchy when documents conflict: **owner's latest explicit instruction → GAME_DESIGN.md → GAME_SYSTEMS.md → TODO.md**. Flag conflicts instead of silently choosing.

## 3. Confirmed constraints

- Physical realistic futuristic cyberpunk world; not VR.
- Morning/Afternoon/Night day; activities consume actual in-game time; locations/NPCs have schedules.
- Body changes use **complete protagonist-only presets**. Never exchange individual parts or mix preset parts.
- NPCs are independent adult characters, never selectable protagonist bodies.
- The protagonist **retains progression when changing bodies**.
- Activities/progression/replayability outrank a complex main storyline.
- First prototype stays intentionally small.
- All characters are adults. Real adult performer likeness/identity requires appropriate authorization; default to original fictional characters/placeholders.
- HTML, CSS, and vanilla JavaScript only; no backend for the prototype.

## 4. Prototype defaults to implement

Treat PD values as approved starting rules for coding, but label them provisional in discussion and tuning. Do not silently alter them; record tuning changes in the design documents.

Key defaults:

- Operational day **08:00–02:00**, 30-minute increments; Day 1 Monday at the apartment.
- Morning 08:00–13:00, Afternoon 13:00–20:00, Night 20:00–02:00.
- Sleep at the apartment or forced transition at 02:00 advances the operational day and resets daily compliment flags.
- Travel is always 30 minutes and only to a location open at arrival.
- Locations: apartment daily; corporation Mon–Fri 09:00–17:00; clinic Mon–Sat 10:00–20:00; nightclub daily 20:00–02:00.
- Starting attributes 5/5/5/5, Credits 100, XP 0, level 1.
- Attribute range 0–20. XP thresholds: level 2 at 100, 3 at 250, 4 at 500, 5 at 1,000.
- Presets: Atlas owned/equipped; Aster 250 Credits; Vesper 600 Credits. Buy/switch at clinic only; ownership permanent.
- Adaptation: 720 minutes in a configuration per level, levels 0–5. Opposite switch adds 50 Credits and 30 minutes per pre-action source level to the 100-Credit/60-minute base.
- Therapy: clinic, 60 minutes, 50 Credits, −720 minutes from current configuration.
- NPCs: Mara Voss, Jonah Reed, Sasha Kline, Theo Park, Iris Vale, using the schedules in GAME_DESIGN.md §4/§9.
- Relationships: Affinity/Trust integers 0–10, no decay/stages/gating.
- UI: one responsive page with placeholders and human-readable disabled reasons.
- Save: one LocalStorage slot `chrome-life-save-v1`, payload version 1, autosave after every completed action.

Use the full tables in GAME_DESIGN.md/GAME_SYSTEMS.md for activity durations, requirements, outcomes, NPC windows, and interaction effects. Do not invent additional values around them.

## 5. Critical implementation rules

1. **Validate before mutating.** A blocked activity/travel must not change time, Credits, XP, attributes, relationships, adaptation, ownership, equipped preset, or the save.
2. **Full-fit rule:** activities and targeted interactions must finish by closing time, relevant NPC window end, and 02:00. Travel must arrive before 02:00 at an open destination.
3. **Adaptation accrual:** minutes from an action accrue to the configuration equipped at action start. For switching, the new preset equips only at completion and old-configuration minutes accrue during the appointment.
4. **Penalty snapshot:** opposite-switch cost/time use the source configuration level captured before the appointment.
5. **Progression retention:** switching presets must never modify attributes, Credits, XP/derived level, or relationships.
6. **NPC separation:** NPC records must not contain owned/equipped preset fields and NPC assets must not be reusable as protagonist presets.
7. **Autosave:** save only resulting valid state after completed actions/transitions; Save Now may write current valid state on demand.
8. **Single state:** UI renders from one serializable state object and dispatches actions; screens do not own hidden gameplay state.

## 6. Anti-invention and scope guardrails

Do not add mechanics or content merely because they are common in life sims. In particular, do not introduce during the first prototype:

- energy/fatigue, hunger, health, or injury systems;
- mandatory work shifts, promotions, firing, or performance scores;
- skills or reputation;
- bars or locations beyond apartment/corporation/clinic/nightclub;
- relationship stages, dating states, dialogue trees, decay, or gating;
- complex medical diagnoses/treatments/cooldowns;
- preset stats, body-part mixing, selling/deleting presets, or non-clinic switching;
- complex events, storyline, endings, audio, accounts, backend, cloud saves, multiple slots, export/import;
- additional activities, prices, schedules, characters, or rewards beyond the PD tables.

If implementation exposes a missing detail, stop and either record a proposed PD revision for owner approval or choose the interpretation already documented in GAME_SYSTEMS.md. Do not conceal an invention as a placeholder constant.

## 7. Documentation and tuning workflow

- GAME_DESIGN.md is authoritative for player-facing design and PD tables.
- GAME_SYSTEMS.md is authoritative for execution semantics and system interactions.
- TODO.md separates first-prototype tasks from later development.
- When playtesting changes a PD value, update all affected tables and TODO acceptance checks in the same change.
- Keep CONF, PROP, and PD identifiers stable; add revisions rather than redefining an ID silently.
- Prototype defaults may change after playtesting, but confirmed constraints in §3 require an explicit owner decision to change.

## 8. Technical guardrails

- Vanilla HTML/CSS/JavaScript; no frameworks/build dependencies/backend without explicit approval.
- Keep content and tunable values data-driven: activities, locations, schedules, NPCs, presets, thresholds, and costs should be records consumed by generic systems.
- Prefer the small module layout in GAME_SYSTEMS.md §12, adjusted only if needed for clarity.
- Store save version with the payload. Invalid/mismatched saves fall back to a new game; do not invent migrations for v1.
- Placeholder visuals are CSS initials/descriptor tiles. Do not fetch or generate real-person likenesses.
- Ensure disabled controls expose textual reasons and the layout works when stacked narrowly.

## 9. Session checklist

Before implementation work:

- [ ] Confirm owner approval/go-ahead for coding.
- [ ] Re-read the PD section relevant to the task in both design documents.
- [ ] Confirm the task is first-prototype scope, not Phase 3 later development.
- [ ] Confirm no new mechanic/value/content invention is required.

Before finishing:

- [ ] Tests/checks cover blocked-action atomicity, progression retention, adaptation switching, schedules, and save/load/reset.
- [ ] Any PD tuning change is documented in GAME_DESIGN.md, GAME_SYSTEMS.md, and TODO.md.
- [ ] Summary distinguishes implemented prototype defaults, confirmed rules, and deferred future work.

---

*If it is not Confirmed or a documented PD prototype default, it is not in the first playable prototype.*
