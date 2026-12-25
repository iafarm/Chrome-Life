# CHROME LIFE — Game Design Document

> **Status:** First-playable prototype scope v0.3 — Task 1 foundation implemented  
> **Established:** 2026-12-25  
> **Current phase:** HTML/CSS/vanilla-JS interface foundation only; gameplay systems await Task 1 review.  
> **Companion documents:** [GAME_SYSTEMS.md](GAME_SYSTEMS.md) · [TODO.md](TODO.md) · [CLAUDE.md](CLAUDE.md)

## How to read decision labels

- **Confirmed** — established by the founding brief or subsequent confirmed design reviews.
- **Provisional MVP parameter (PROP-xx)** — broader MVP working default recorded earlier.
- **Prototype default (PD-xx)** — a minimum decision made now so implementation can begin without overdesign. These are intentional starting rules, not final balance or immutable design.
- **Future scope** — explicitly outside the first playable prototype.

---

## 1. Concept and confirmed direction

**CHROME LIFE** is a cyberpunk life-simulation RPG set in a realistic futuristic physical world, not virtual reality. The adult protagonist lives in an apartment, works at a body-modification corporation, and socializes primarily through nightlife, especially the nightclub.

Confirmed constraints remain:

- Days are divided into Morning, Afternoon, and Night.
- Activities consume actual in-game time.
- Locations and NPCs have schedules.
- Body changes use complete protagonist-only presets; individual body parts are never exchanged.
- NPCs are independent characters, never selectable protagonist bodies.
- The protagonist retains all character progression when changing bodies.
- Longer time in one body configuration makes switching to the opposite configuration harder.
- All characters are adults; real-person likeness requires appropriate authorization.
- Initial stack is HTML, CSS, and vanilla JavaScript.

---

## 2. Prototype decision summary

| Area | Prototype default |
|---|---|
| Time | 08:00–02:00 operational day; 30-minute increments; forced sleep transition at 02:00 |
| Calendar | Day 1 is Monday; weekday cycles every seven operational days |
| Travel | 30 minutes; disabled when the full trip cannot finish legally |
| Locations | Apartment, corporation, clinic, nightclub with simple schedules |
| Activities | Small catalog in §5, all with explicit duration, availability, requirements, and outcomes |
| Progression | Start attributes 5; 100 Credits; 0 XP; level 1; XP thresholds to level 5 |
| Presets | Atlas owned; Aster costs 250 Credits; Vesper costs 600 Credits |
| Switching | Clinic only; 100 Credits and 60 minutes base, plus adaptation effects |
| Adaptation | 12 in-configuration hours per level, levels 0–5; opposite switch adds 50 Credits and 30 minutes per level |
| Treatment | Clinic adaptation therapy: 60 minutes, 50 Credits, reduces current-configuration adaptation by one level |
| NPCs | Five named prototype NPCs with fixed schedules and simple interactions |
| Relationships | Affinity and Trust, integer range 0–10, no decay/stages/gating in prototype |
| UI | One responsive page with status bar, location panel, protagonist/preset panels, NPC panel, save controls, and message log |
| Saving | One LocalStorage slot, automatic save after completed actions, simple version 1 payload |

Detailed rules follow. Unless marked Confirmed, numerical values below are **prototype defaults open to playtest tuning**.

---

## 3. Time, sleep, and boundaries — PD-TIME

### 3.1 Operational day

- The operational day starts at **08:00** and ends at **02:00** after midnight.
- Morning is **08:00–13:00**, Afternoon **13:00–20:00**, Night **20:00–02:00**.
- Every action advances time in 30-minute increments; all prototype durations are multiples of 30 minutes.
- The Night period after midnight still belongs to the operational day that began at 08:00.
- **Day 1 is Monday.** The weekday advances only through the end-of-day transition and cycles every seven days.

### 3.2 End of day and sleep

- At **02:00**, the game automatically ends the day: the protagonist returns to the apartment, sleeps through the off-screen 02:00–08:00 interval, the date/weekday advances, time becomes 08:00, and daily interaction limits reset.
- **Sleep / End Day** is available at the apartment at any time. It performs the same transition immediately and has no reward or penalty. There is no energy or fatigue system in the prototype.
- Automatic return at 02:00 has no travel-time or Credits cost.

### 3.3 Boundary rule

- Activities and travel may cross a period boundary.
- An activity may start only if its **full duration finishes by 02:00 and by its location/NPC availability end**. Otherwise it is disabled with an explanation.
- Travel may start only if the 30-minute trip finishes **before 02:00** and the destination is open at the arrival time.
- If an action ends exactly at 02:00, its outcome applies first and the end-of-day transition follows immediately.
- Blocked actions consume no time, Credits, or other resources.

---

## 4. Location and NPC schedules — PD-SCHEDULE

### Locations

| Location | Schedule |
|---|---|
| Apartment | Every day, 08:00–02:00 operational day |
| Corporation | Monday–Friday, 09:00–17:00 |
| Body-modification clinic | Monday–Saturday, 10:00–20:00 |
| Nightclub | Every day, 20:00–02:00 |

The corporation and clinic are closed outside these windows. The player cannot travel to a closed location. If the current location closes, the player must travel elsewhere or end the day; no activity at that location remains available after closing.

### NPC schedule windows

NPC availability uses the operational day. A targeted interaction must finish by both the NPC window end and the location closing time.

| NPC | Schedule windows |
|---|---|
| Mara Voss | Clinic Mon–Sat 10:00–18:00; Nightclub Fri–Sat 21:00–00:00 |
| Jonah Reed | Corporation Mon–Fri 09:00–17:00; Nightclub Wed & Fri 20:30–23:30 |
| Sasha Kline | Nightclub every day 21:00–02:00 |
| Theo Park | Nightclub every day 20:00–02:00 |
| Iris Vale | Clinic Tue, Thu & Sat 12:00–20:00; Nightclub Sat 21:00–02:00 |

---

## 5. Prototype activity catalog — PD-ACTIVITIES

All activities require being at the relevant location while it is open and fitting fully before closing/02:00. Costs are paid only when a valid activity completes.

### 5.1 Apartment

| Activity | Duration | Requirement | Outcome |
|---|---:|---|---|
| Exercise | 60 min | None beyond location | Fitness +1; XP +10 |
| Study | 60 min | None beyond location | Intelligence +1; XP +10 |
| Mirror Practice | 30 min | None beyond location | Confidence +1; XP +5 |
| Sleep / End Day | Special | At apartment | Return to apartment; next operational day at 08:00; no other effect |

### 5.2 Corporation, Monday–Friday 09:00–17:00

| Activity | Duration | Requirement | Outcome |
|---|---:|---|---|
| Work Session | 60 min | Corporation open | Credits +40; Intelligence +1; XP +10 |
| Training Session | 120 min | Corporation open | Intelligence +2; Confidence +1; XP +20 |

No mandatory shift, promotion, firing, performance score, or work consequences are included.

### 5.3 Body-modification clinic, Monday–Saturday 10:00–20:00

| Activity | Duration | Requirement | Outcome |
|---|---:|---|---|
| Consultation | 30 min | Clinic open | Intelligence +1; XP +5 |
| Buy Preset | 60 min | Preset not owned; enough Credits | Add preset to inventory; deduct listed price |
| Switch Preset | 60 min + adaptation time | Preset owned and not equipped; enough Credits | Equip complete preset at completion |
| Adaptation Therapy | 60 min | Credits ≥ 50; current adaptation level > 0 | Deduct 50 Credits; reduce current-configuration adaptation by one level |

### 5.4 Nightclub, every day 20:00–02:00

| Activity | Duration | Cost | Outcome |
|---|---:|---:|---|
| Mingle | 30 min | — | Charisma +1; XP +5 |
| Dance Solo | 60 min | 10 Credits | Fitness +1; Charisma +1; XP +10 |
| Watch DJ Set | 60 min | — | Confidence +1; XP +5 |

### 5.5 NPC interactions

Available only while the target NPC is present; the full interaction must fit the NPC schedule and location hours.

| Interaction | Duration | Availability | Outcome |
|---|---:|---|---|
| Talk | 30 min | Anywhere NPC is present | Affinity +1 |
| Compliment | 30 min | Anywhere NPC is present; once per NPC per operational day | Affinity +2 |
| Ask a Question | 30 min | Corporation or clinic only | Trust +1 |
| Share a Drink | 30 min | Nightclub only; 15 Credits | Affinity +1; Trust +1 |
| Dance Together | 60 min | Nightclub only | Affinity +2 |

No relationship decay, stages, gating, dialogue trees, or romantic progression are included in the prototype.

---

## 6. Progression — PD-PROGRESSION

### Starting state

- Day 1, Monday, 08:00, at the Apartment.
- Fitness 5, Intelligence 5, Charisma 5, Confidence 5.
- Credits 100.
- XP 0, level 1.
- Atlas equipped and owned; Aster and Vesper locked/unowned.
- Adaptation minutes: masculine 0, feminine 0.
- Affinity/Trust with every NPC: 0/0.
- No compliment used yet.

The protagonist is displayed generically as “Protagonist”; no pre-game customization is included.

### Rules

- Attributes are integers with a prototype range of **0–20**. Gains stop at 20.
- Credits cannot be spent below zero; actions with insufficient Credits are disabled.
- Level is derived from cumulative XP using these thresholds: level 2 at 100 XP, level 3 at 250, level 4 at 500, level 5 at 1,000. Level 5 is the prototype maximum.
- Level has **no mechanical bonus** in the prototype; it is a progression record only.
- Attributes do not gate prototype activities. They are visible character progression gained through the catalog outcomes.
- Skills and reputation are future scope, not prototype systems.
- **Changing presets never changes attributes, Credits, XP, level, or relationships.**

---

## 7. Body presets and switching — PD-PRESETS

### Catalog

| Preset | Configuration | Starting status | Unlock price |
|---|---|---|---:|
| Atlas | Masculine | Owned and equipped at start | — |
| Aster | Feminine | Locked | 250 Credits |
| Vesper | Feminine | Locked | 600 Credits |

Placeholder presentation is a colored initials/visual tile plus a short descriptor:

- **Atlas:** athletic masculine silhouette.
- **Aster:** slender feminine silhouette with long hair.
- **Vesper:** elegant feminine silhouette with short silver hair.

No preset has mechanical stat differences in the prototype. Once bought, a preset remains permanently owned and can be re-equipped. Presets cannot be sold, deleted, mixed by body part, or applied to NPCs.

### Acquisition and switching

- Buying and switching occur only at the clinic while it is open.
- **Buy Preset** takes 60 minutes, deducts the listed price, adds the preset to inventory, and does **not** automatically equip it.
- **Switch Preset** requires an owned, unequipped preset.
- Base switch cost/time is **100 Credits and 60 minutes**.
- Switching within the same configuration has no adaptation surcharge.
- Switching to the opposite configuration adds the adaptation penalty in §8.
- The complete preset becomes equipped only when the appointment completes.
- The UI must show total cost and total duration before confirmation.

---

## 8. Minimal body adaptation — PD-ADAPTATION

### Tracking

- Track accumulated in-configuration minutes separately for masculine and feminine configurations.
- While time advances, minutes accrue to the configuration equipped at the start of that action.
- Adaptation level = **1 level per 720 accumulated minutes (12 hours)**, capped at level 5. Stored minutes cap at 3,600 per configuration.
- Adaptation does not decay and does not reset when switching. Time in the other configuration increases that configuration’s separate total.

### Opposite-configuration penalty

When switching out of the current configuration into the opposite configuration:

- Let `L` be the current configuration’s adaptation level before the appointment.
- Extra cost = **50 × L Credits**.
- Extra time = **30 × L minutes**.
- Total switch = **100 + 50L Credits** and **60 + 30L minutes**.
- The penalty quoted before confirmation does not change during the appointment.

Examples: level 0 = 100 Credits/60 minutes; level 2 = 200 Credits/120 minutes; level 5 = 350 Credits/210 minutes.

This is not a permanent block: the player can earn Credits, use therapy, or switch when the appointment fits clinic hours.

### Medical treatment

- **Adaptation Therapy** at the clinic takes 60 minutes and costs 50 Credits.
- It subtracts 720 minutes from the **currently equipped configuration**, reducing that adaptation by one level, minimum 0.
- It may be repeated while Credits, time, and adaptation level permit.
- No diagnosis, cooldown, complex treatment types, or other medical mechanics are included.

---

## 9. NPC roster and relationships — PD-NPCS

All NPCs are original fictional adults. Prototype visuals use initials tiles and short appearance text; no performer likeness is used.

| NPC | Identity and occupation | Appearance | Encounter summary |
|---|---|---|---|
| Mara Voss, 29 | Clinic technician | Adult woman; dark bob; teal clinic uniform | Clinic by day; selected weekend nights |
| Jonah Reed, 34 | Corporate systems analyst | Adult man; glasses; navy suit | Corporation by day; selected nights |
| Sasha Kline, 27 | Nightclub DJ | Adult woman; violet ponytail; headphones | Nightclub nightly from 21:00 |
| Theo Park, 31 | Nightclub bartender | Adult man; short beard; tattooed forearms; black shirt | Nightclub nightly from 20:00 |
| Iris Vale, 38 | Independent body-mod consultant | Adult woman; silver pixie hair; black tailored outfit | Clinic selected days; Saturday night |

Exact schedule windows are in §4.

### Relationship rules

- Affinity and Trust are separate integers for each NPC.
- Prototype range is **0–10**; gains cap at 10.
- Both start at 0.
- Only the interactions in §5.5 change them.
- No decay, stages, prerequisites, dialogue trees, dating states, or hidden modifiers are included.
- Values are displayed numerically beside each present NPC.

---

## 10. Minimum UI — PD-UI

The prototype uses one responsive page rather than separate routed screens.

### Layout

1. **Top status bar:** weekday/day number, clock, period, current location, Credits, level and XP.
2. **Location panel:** location name, open/closed status, short context/status line, present NPCs, location activities, and travel buttons for other locations.
3. **NPC actions:** shown on each present NPC card.
4. **Protagonist panel:** placeholder preset visual, preset name/configuration, attributes, XP/level, and adaptation levels for both configurations.
5. **Presets panel:** owned and locked presets. Buy/Switch buttons and quoted cost/time appear in clinic context.
6. **Save panel:** autosave status, Save Now, Load Saved Game, and Reset Game controls.
7. **Message log:** latest outcome and reasons an action is unavailable.

### Presentation rules

- Placeholder visuals are colored tiles with preset/NPC initials plus descriptor text. No generated or borrowed character imagery is required.
- Unavailable actions remain visible when useful but disabled, with a short reason such as “Clinic is closed,” “Needs 250 Credits,” “Ends after closing,” or “Already complimented today.”
- Switching presets and resetting the save require confirmation.
- Layout must remain usable when stacked on a narrow/mobile-width browser.
- Target: current evergreen desktop/mobile browsers. No backend, account, or server is required.

---

## 11. Saving — PD-SAVE

- Use **one LocalStorage slot** under `chrome-life-save-v1`.
- Save payload version is **1** and contains `{ version: 1, savedAt, state }`.
- **Autosave after every completed action**, including travel, activities, NPC interactions, buying, switching, therapy, and sleep/end-of-day transitions.
- Blocked actions do not alter state and do not trigger a new save.
- **Save Now** writes the current state immediately.
- On boot, if a valid version-1 save exists, show **Continue** and **New Game**. New Game asks for confirmation and overwrites the slot.
- **Load Saved Game** restores the slot if valid.
- **Reset Game** asks for confirmation, clears the slot, initializes the starting state, and autosaves that new state.
- Invalid, missing, or incompatible saves are ignored and a new game starts; no migration, multiple slots, cloud save, export, or import is included.

The saved state includes date/day/time, location, progression, Credits, preset ownership/equipped preset, adaptation minutes, NPC Affinity/Trust, and daily compliment flags.

---

## 12. MVP scope and future scope

### First playable prototype includes

- Clock/calendar, schedules, travel, boundary rules, and sleep transition.
- Apartment, corporation, clinic, and nightclub.
- The activity and NPC interaction catalog in §5.
- Attributes, Credits, XP, and levels 1–5.
- Three presets, clinic purchase/switching, minimal adaptation, and therapy.
- Five NPCs with Affinity/Trust.
- One-page UI with placeholders.
- One-slot autosaving LocalStorage.

### Future scope only

Bars and additional venues, more NPCs/presets/activities, skills, reputation, advanced relationships/dating, complex events or storyline, endings/win–lose structure, audio, multiple/cloud saves, advanced medical mechanics, mandatory work shifts/promotions, elaborate art, and broader simulation systems.

---

## 13. Content policy

- All named characters are adults.
- NPCs and presets use original fictional identities and placeholder presentations.
- No real performer likeness or identity may be used without documented appropriate authorization.
- NPCs must never be presented as protagonist presets.

---

## 14. Remaining blockers

**No design decisions currently block implementation of the first playable prototype**, subject to project-owner approval of these prototype defaults.

The only pre-implementation gate is procedural: implementation begins after explicit owner go-ahead. Tuning values may change after playtesting, but changes should be recorded as revisions to PD decisions rather than silently invented during coding.

---

*Next step: review the Task 1 foundation, then implement gameplay systems in the order listed in TODO.md.*
