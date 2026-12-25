# CHROME LIFE — Systems Design

> **Status:** First-playable prototype v0.3 — Task 1 foundation implemented  
> **Established:** 2026-12-25  
> **Companions:** [GAME_DESIGN.md](GAME_DESIGN.md) · [TODO.md](TODO.md) · [CLAUDE.md](CLAUDE.md)

This document defines the minimum system behavior needed for the first playable prototype. Values marked **PD** are prototype defaults approved for planning and implementation, subject to playtest tuning. They are not final balance rules.

---

## 1. Prototype system map

| ID | System | Prototype responsibility | Decision status |
|---|---|---|---|
| S1 | Time & Calendar | Operational date/time, periods, 30-minute advancement, end-of-day transition | PD-TIME |
| S2 | Activities | Catalog validation, duration, requirements, outcomes | PD-ACTIVITIES |
| S3 | Locations & Travel | Four locations, schedules, 30-minute travel | PD-SCHEDULE |
| S4 | Apartment | Exercise, study, mirror practice, sleep | PD-ACTIVITIES |
| S5 | Work | Work/training sessions at the corporation | PD-ACTIVITIES |
| S6 | Clinic | Consultation, preset purchase/switching, adaptation therapy | PD-PRESETS / PD-ADAPTATION |
| S7 | Nightclub | Mingle, dance, DJ set, NPC encounters | PD-ACTIVITIES / PD-NPCS |
| S8 | Protagonist | Progression, Credits, owned/equipped preset, adaptation | PD-PROGRESSION |
| S9 | NPCs | Five fixed NPCs, schedules, appearances, placements | PD-NPCS |
| S10 | Relationships | Affinity and Trust, range 0–10 | PD-NPCS |
| S11 | Progression | Attributes 0–20, Credits, XP, derived levels 1–5 | PD-PROGRESSION |
| S12 | Body Presets | Atlas, Aster, Vesper; ownership and whole-preset switching | PD-PRESETS |
| S13 | Adaptation | Per-configuration minutes/levels, switch penalty, therapy | PD-ADAPTATION |
| S14 | Persistence | One LocalStorage slot, autosave, version 1 | PD-SAVE |
| S15 | Presentation / UI | One-page status/location/protagonist/preset/NPC/save interface | PD-UI |
| S16 | Content & Assets | Original text data and placeholder visual tiles | PD-UI / content policy |

Future systems remain future scope: skills, reputation, bars/additional venues, advanced relationships/dating, complex events/story/endings, audio, multiple/cloud saves, elaborate medical mechanics, mandatory shifts/promotions, and expanded catalogs.

---

## 2. Shared execution rules

### 2.1 Authoritative state

Use one serializable state object containing:

- operational day number, derived weekday, time, and current location;
- attributes, Credits, XP;
- owned preset IDs and equipped preset ID;
- adaptation minutes by configuration;
- NPC Affinity/Trust;
- used daily compliment NPC IDs;
- save version/timestamp at the persistence boundary.

UI derives display values from state. Level is derived from XP; weekday is derived from day number.

### 2.2 Action validation order

For a location activity or NPC interaction, validate before mutating anything:

1. Player is at the activity location and it is open.
2. Full duration fits before location closing and before 02:00.
3. For NPC actions, NPC is present and the full action fits the NPC window.
4. Credits and other simple requirements are met.
5. Daily or ownership restrictions are met.

If validation fails, show the reason and change no time, Credits, progression, relationships, adaptation, or save state.

For travel, validate that the destination is open at the arrival time and arrival is before 02:00.

### 2.3 Completion order

For a valid action:

1. Capture the equipped configuration at action start for adaptation accrual.
2. Deduct any Credits cost.
3. Advance time, accruing elapsed minutes to the starting configuration.
4. Apply outcomes.
5. For switching, equip the new preset only at completion.
6. If time is exactly 02:00, apply outcomes first, then perform end-of-day transition.
7. Autosave the resulting state.

Sleep/End Day is the special immediate transition action and does not use duration validation.

---

## 3. S1 — Time & Calendar

### Prototype defaults

- Operational day: 08:00–02:00.
- Morning 08:00–13:00; Afternoon 13:00–20:00; Night 20:00–02:00.
- Time step: 30 minutes. Every prototype duration is a multiple of 30 minutes.
- Day 1 is Monday. Weekday cycles Monday–Sunday by operational day number.
- After midnight and before 02:00, the displayed operational date/weekday remains the day that began at 08:00.

### End-of-day transition

At 02:00, or when Sleep/End Day is selected at the apartment:

1. Set location to Apartment.
2. Increment operational day number by 1.
3. Set time to 08:00.
4. Clear daily compliment flags.
5. Autosave.

There is no fatigue/energy state and no reward or penalty for sleeping early or being automatically returned at 02:00.

### Boundary behavior

- Period boundaries do not interrupt actions.
- Activities must finish by 02:00 and by relevant closing/window end.
- Travel must arrive before 02:00 while the destination is open.
- Actions ending exactly at 02:00 complete, then transition.

---

## 4. S3 — Locations, schedules, and travel

| Location | Open window |
|---|---|
| Apartment | Every day 08:00–02:00 |
| Corporation | Mon–Fri 09:00–17:00 |
| Clinic | Mon–Sat 10:00–20:00 |
| Nightclub | Every day 20:00–02:00 |

Travel to another location always takes 30 minutes in the prototype. There is no distance map or free instant navigation. Traveling to the current location is unavailable.

NPC windows:

| NPC | Windows |
|---|---|
| Mara Voss | Clinic Mon–Sat 10:00–18:00; Nightclub Fri–Sat 21:00–00:00 |
| Jonah Reed | Corporation Mon–Fri 09:00–17:00; Nightclub Wed/Fri 20:30–23:30 |
| Sasha Kline | Nightclub daily 21:00–02:00 |
| Theo Park | Nightclub daily 20:00–02:00 |
| Iris Vale | Clinic Tue/Thu/Sat 12:00–20:00; Nightclub Sat 21:00–02:00 |

Schedule checks use the operational date. Nightclub/NPC windows ending at 02:00 belong to the operational day that started the previous morning.

---

## 5. S2/S4/S5/S6/S7 — Activity catalog

### Apartment

| Activity | Duration | Outcomes / notes |
|---|---:|---|
| Exercise | 60m | Fitness +1; XP +10 |
| Study | 60m | Intelligence +1; XP +10 |
| Mirror Practice | 30m | Confidence +1; XP +5 |
| Sleep / End Day | Special | End-of-day transition |

### Corporation

| Activity | Duration | Availability | Outcomes / notes |
|---|---:|---|---|
| Work Session | 60m | Mon–Fri while open | Credits +40; Intelligence +1; XP +10 |
| Training Session | 120m | Mon–Fri while open | Intelligence +2; Confidence +1; XP +20 |

There is no mandatory shift or attendance enforcement.

### Clinic

| Activity | Duration | Requirements | Outcomes / notes |
|---|---:|---|---|
| Consultation | 30m | Clinic open | Intelligence +1; XP +5 |
| Buy Preset | 60m | Target unowned; can pay | Deduct price; add ownership; no auto-equip |
| Switch Preset | Dynamic | Target owned/unequipped; can pay total | Equip target at completion |
| Adaptation Therapy | 60m | 50 Credits; current adaptation level >0 | Reduce current-configuration minutes by 720 |

### Nightclub

| Activity | Duration | Cost | Outcomes |
|---|---:|---:|---|
| Mingle | 30m | — | Charisma +1; XP +5 |
| Dance Solo | 60m | 10 Credits | Fitness +1; Charisma +1; XP +10 |
| Watch DJ Set | 60m | — | Confidence +1; XP +5 |

### NPC interactions

| Interaction | Duration | Conditions | Outcome |
|---|---:|---|---|
| Talk | 30m | NPC present | Affinity +1 |
| Compliment | 30m | NPC present; unused today | Affinity +2; mark used today |
| Ask a Question | 30m | Corporation or clinic | Trust +1 |
| Share a Drink | 30m | Nightclub; 15 Credits | Affinity +1; Trust +1 |
| Dance Together | 60m | Nightclub | Affinity +2 |

No prerequisites beyond location, presence, time-fit, Credits where listed, and the compliment daily flag.

---

## 6. S8/S11 — Protagonist and progression

### Initial state

- Day 1 Monday, 08:00, Apartment.
- Fitness, Intelligence, Charisma, Confidence: 5 each.
- Credits: 100.
- XP: 0; level: 1.
- Equipped/owned: Atlas.
- Adaptation minutes: masculine 0, feminine 0.
- Every NPC relationship: Affinity 0, Trust 0.

### Rules

- Attributes clamp to 0–20 after gains.
- Credits are clamped at zero by validation; costs cannot overdraw.
- Level thresholds from cumulative XP: L2=100, L3=250, L4=500, L5=1,000. Maximum prototype level is 5.
- Level is derived for display and has no mechanical bonus.
- Attributes do not gate activities in the prototype.
- Switching presets does not alter attributes, Credits, XP, level, or relationships.

---

## 7. S9/S10 — NPCs and relationships

### Roster

| NPC | Age/occupation | Placeholder appearance |
|---:|---|---|
| Mara Voss | 29, clinic technician | Adult woman, dark bob, teal clinic uniform |
| Jonah Reed | 34, corporate systems analyst | Adult man, glasses, navy suit |
| Sasha Kline | 27, nightclub DJ | Adult woman, violet ponytail, headphones |
| Theo Park | 31, nightclub bartender | Adult man, short beard, tattooed forearms, black shirt |
| Iris Vale | 38, body-mod consultant | Adult woman, silver pixie hair, black tailored outfit |

All are original fictional adults. Their schedules are defined in §4.

### Relationships

- Store Affinity and Trust separately per NPC.
- Both are integers starting at 0 and clamped to 0–10.
- Apply only the interaction outcomes in §5.
- Compliment has a per-NPC daily flag reset by end-of-day transition.
- No decay, stages, dialogue trees, thresholds, gating, or dating states.

NPC records contain identity, occupation, appearance descriptor, accent/visual tile data, schedule windows, and relationship values. They contain no preset-ownership or equipping fields.

---

## 8. S12 — Body presets

| Preset | Configuration | Status/price | Placeholder |
|---|---|---|---|
| Atlas | Masculine | Owned/equipped initially | Athletic masculine silhouette |
| Aster | Feminine | 250 Credits | Slender feminine silhouette, long hair |
| Vesper | Feminine | 600 Credits | Elegant feminine silhouette, short silver hair |

Rules:

- Purchase and switching only at the clinic while open.
- Buy takes 60 minutes, deducts price, adds ownership, and does not equip.
- Owned presets are permanent; no sell/delete.
- Presets have no stat differences.
- Switch requires owned and unequipped target.
- Switching replaces the entire preset and never alters progression.

---

## 9. S13 — Adaptation and transformation

### Tracking

State per configuration:

```text
adaptationMinutes[masculine]
adaptationMinutes[feminine]
```

- Each elapsed minute from a completed action or travel accrues to the configuration equipped at the action start.
- Level = `min(5, floor(minutes / 720))`.
- Stored minutes cap at 3,600 per configuration.
- Minutes do not decay or reset on switching.

### Switch cost/time

Let `L` be the current configuration’s level before a switch.

| Switch type | Credits | Duration |
|---|---:|---:|
| Same configuration | 100 | 60m |
| Opposite configuration | 100 + 50L | 60m + 30L m |

The quoted `L`, cost, and duration are captured before validation/completion and do not change because minutes accrue during the appointment.

The full appointment must fit before clinic closing at 20:00 and before 02:00. The new preset equips only on completion. Adaptation minutes during the appointment accrue to the old configuration.

### Therapy

- Clinic only, 60 minutes, 50 Credits.
- Requires current-configuration level >0.
- Subtracts 720 minutes from the currently equipped configuration, clamped at 0.
- Repeatable while valid.
- No cooldown or additional medical sub-mechanics.

---

## 10. S14 — Persistence

### Prototype defaults

- One LocalStorage key: `chrome-life-save-v1`.
- Payload: `{ version: 1, savedAt: ISO timestamp, state }`.
- Autosave after every completed action and end-of-day transition.
- Save Now writes immediately.
- Boot with a valid save shows Continue/New Game; New Game confirms overwrite.
- Load restores a valid slot.
- Reset confirms, clears the key, creates initial state, and autosaves it.
- Invalid/missing/version-mismatched saves are ignored and replaced by a new game when saving next occurs.
- No migration, multiple slots, cloud, export, or import.

Autosave status text should indicate the last completed save without requiring a separate save-management system.

---

## 11. S15 — One-page UI

### Required regions

1. **Status bar:** `Weekday · Day N`, clock, period, current location, Credits, level/XP.
2. **Location panel:** location name, open status, present NPC cards, activities, and travel buttons.
3. **Protagonist panel:** preset initials tile, preset name/configuration, four attributes, XP/level, adaptation levels.
4. **Presets panel:** Atlas/Aster/Vesper ownership and status; Buy/Switch controls at clinic; total quoted cost/time for switching.
5. **Save panel:** autosave status, Save Now, Load, Reset.
6. **Message log:** latest result or blocked-action reason.

### Interaction/presentation defaults

- Placeholder visuals are CSS-colored initials tiles/descriptors, not external character art.
- Buttons for unavailable actions are disabled and paired with a human-readable reason.
- Switch and Reset use confirmation.
- Responsive stacking below desktop width; no routed pages.
- Target current evergreen browsers; no backend or account.

---

## 12. Technical architecture — proposed implementation shape

Task 1 implements only the foundation subset (`index.html`, CSS, state, location/character data, display-time derivations, UI, and entry point). The remaining system modules below are deferred until their tasks are reviewed and authorized.

```text
index.html
css/styles.css
js/
  main.js          boot, event wiring
  state.js         initial state and serialization boundary
  time.js          clock/calendar/transitions/schedule checks
  activities.js    generic validation/execution
  locations.js     location/schedule/travel data access
  characters.js    protagonist/NPC accessors
  relationships.js Affinity/Trust updates
  progression.js   attributes/Credits/XP/level
  bodyPresets.js   catalog, purchase, switching quotes
  adaptation.js    accrual, levels, penalties, therapy
  save.js          one-slot LocalStorage load/save/reset
  ui.js            one-page rendering from state
  data/
    activities.js
    locations.js
    npcs.js
    presets.js
assets/            only if approved placeholder assets are later added
```

Principles:

- Content and tunable PD values live in data/config records where practical.
- Systems mutate authoritative state; UI only renders and dispatches actions.
- Invalid actions never partially mutate state.
- Keep modules only as granular as the prototype requires; do not build future systems speculatively.

---

## 13. Core flows

### Travel/activity flow

```text
Validate location, schedule fit, NPC presence, Credits, and special flags
→ deduct cost if any
→ advance 30-minute increments and accrue adaptation to starting configuration
→ apply outcomes
→ if 02:00 reached, end day after outcomes
→ autosave
→ render result/reason
```

### Preset switch flow

```text
At clinic → choose owned unequipped preset
→ quote base + adaptation cost/time from pre-action source level
→ validate Credits and full appointment fit
→ deduct total cost
→ advance appointment; old configuration accrues minutes
→ equip complete target preset
→ autosave/render
```

### Boot/save flow

```text
Read chrome-life-save-v1
→ valid version 1: Continue or confirmed New Game
→ invalid/missing: initialize Day 1 state
→ autosave after completed actions
```

---

## 14. Remaining blockers

**No systems decisions currently block implementation of the first playable prototype**, subject to owner approval of the PD defaults.

Playtesting may revise tuning constants. Such revisions should update the PD tables and TODO rather than being introduced silently in code.

---

*Task 1 foundation is implemented for review; later gameplay systems begin only after explicit owner go-ahead.*
