import { ATTRIBUTE_DEFINITIONS, STARTING_PRESET } from "./data/character.js";
import { LOCATIONS, getLocationById } from "./data/locations.js";
import { formatClock, getPeriodLabel, getWeekday } from "./systems/time.js";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderTopBar(state, currentLocation) {
  const weekday = getWeekday(state.day);
  const clock = formatClock(state.timeMinutes);
  const period = getPeriodLabel(state.timeMinutes);
  const { protagonist } = state;

  return `
    <header class="topbar">
      <div class="brand">
        <div class="brand-mark" aria-hidden="true">CL</div>
        <div>
          <h1>CHROME LIFE</h1>
          <p>Cyberpunk life-simulation RPG · Foundation build</p>
        </div>
      </div>

      <div class="status-chips" aria-label="Current game status">
        <span class="status-chip">
          <span>Calendar</span>
          <strong>${escapeHtml(weekday)} · Day ${state.day}</strong>
        </span>
        <span class="status-chip status-chip--time">
          <span>Time</span>
          <strong>${escapeHtml(clock)} · ${escapeHtml(period)}</strong>
        </span>
        <span class="status-chip">
          <span>Location</span>
          <strong>${escapeHtml(currentLocation.name)}</strong>
        </span>
        <span class="status-chip status-chip--credits">
          <span>Credits</span>
          <strong>${protagonist.credits}</strong>
        </span>
      </div>
    </header>
  `;
}

function renderNavigation(state, selectedLocationId) {
  const buttons = LOCATIONS.map((location) => {
    const isCurrent = location.id === state.currentLocationId;
    const isSelected = location.id === selectedLocationId;

    return `
      <button
        class="nav-button"
        type="button"
        data-location-id="${escapeHtml(location.id)}"
        aria-pressed="${isSelected}"
        aria-current="${isCurrent ? "location" : "false"}"
      >
        <span class="nav-button__title">
          <span>${escapeHtml(location.name)}</span>
          ${isCurrent ? '<span class="current-badge">You are here</span>' : ""}
        </span>
        <span class="nav-button__meta">${escapeHtml(location.scheduleLabel)}</span>
      </button>
    `;
  }).join("");

  return `
    <section class="panel navigation-panel" aria-labelledby="navigation-title">
      <div class="panel__header">
        <div>
          <p class="eyebrow">Navigation</p>
          <h2 id="navigation-title">Locations</h2>
        </div>
      </div>
      <div class="navigation-list">${buttons}</div>
      <div class="foundation-note">
        <strong>Task 1 foundation</strong>
        Location selection previews the interface only. Travel, activities, NPCs,
        relationships, preset switching, adaptation, economy outcomes, and saving
        are intentionally deferred to later tasks.
      </div>
    </section>
  `;
}

function renderActivityCards(location) {
  return location.placeholderActivities
    .map(
      (activity) => `
        <article class="activity-card">
          <h4>${escapeHtml(activity.name)}</h4>
          <p>${escapeHtml(activity.detail)}</p>
          <div class="activity-card__footer">
            <span class="duration">${escapeHtml(activity.durationLabel)}</span>
            <span class="planned-label">Planned · Not wired</span>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderLocationPanel(state, selectedLocation) {
  const isCurrentLocation = selectedLocation.id === state.currentLocationId;
  const eyebrow = isCurrentLocation ? "Current location" : "Location preview";
  const status = isCurrentLocation ? "You are here" : "Preview only";

  return `
    <section class="panel location-panel" aria-labelledby="location-title">
      <div class="location-hero">
        <p class="eyebrow">${eyebrow}</p>
        <h2 id="location-title">${escapeHtml(selectedLocation.name)}</h2>
        <p class="description">${escapeHtml(selectedLocation.description)}</p>
        <div class="location-meta">
          <span class="meta-pill">Schedule <strong>${escapeHtml(selectedLocation.scheduleLabel)}</strong></span>
          <span class="meta-pill">Context <strong>${escapeHtml(selectedLocation.shortLabel)}</strong></span>
          <span class="meta-pill">Status <strong>${status}</strong></span>
        </div>
      </div>

      ${
        isCurrentLocation
          ? ""
          : `
            <div class="preview-banner" role="status">
              <span aria-hidden="true">◎</span>
              <span>
                <strong>Preview only.</strong>
                You are currently at ${escapeHtml(getLocationById(state.currentLocationId).name)}.
                Travel rules arrive in a later implementation task.
              </span>
            </div>
          `
      }

      <div class="activity-heading">
        <h3>Activity area</h3>
        <span class="muted small">Task 1 placeholders</span>
      </div>
      <div class="activity-grid">${renderActivityCards(selectedLocation)}</div>
    </section>
  `;
}

function renderCharacterPanel(state) {
  const { protagonist } = state;
  const preset = STARTING_PRESET;

  const attributes = ATTRIBUTE_DEFINITIONS.map((definition) => {
    const value = protagonist.attributes[definition.id] ?? 0;
    const percent = Math.min(100, Math.max(0, (value / definition.max) * 100));

    return `
      <div class="attribute-row">
        <div class="attribute-row__header">
          <span>${escapeHtml(definition.label)}</span>
          <strong>${value} <span class="muted">/ ${definition.max}</span></strong>
        </div>
        <div class="attribute-track" aria-hidden="true">
          <div class="attribute-fill" style="width: ${percent}%"></div>
        </div>
      </div>
    `;
  }).join("");

  return `
    <section class="panel character-panel" aria-labelledby="character-title">
      <div class="panel__header">
        <div>
          <p class="eyebrow">Character status</p>
          <h2 id="character-title">Protagonist</h2>
        </div>
      </div>

      <div class="character-identity">
        <div class="avatar-tile" aria-hidden="true">${escapeHtml(preset.initials)}</div>
        <div>
          <h3>${escapeHtml(preset.name)}</h3>
          <p>${escapeHtml(preset.configuration)} preset</p>
          <p>${escapeHtml(preset.descriptor)}</p>
        </div>
      </div>

      <div class="level-row">
        <span>Level</span>
        <strong>${protagonist.level} · ${protagonist.xp} XP</strong>
      </div>

      <div class="attribute-list">${attributes}</div>

      <div class="credits-card">
        <span>Credits</span>
        <strong>${protagonist.credits}</strong>
      </div>

      <p class="character-note">
        Starting snapshot only. Activity outcomes and economy changes are deferred.
      </p>
    </section>
  `;
}

export function renderApp(root, state, uiState) {
  const currentLocation = getLocationById(state.currentLocationId);
  const selectedLocation = getLocationById(uiState.selectedLocationId);

  root.innerHTML = `
    ${renderTopBar(state, currentLocation)}

    <div class="layout">
      <div class="stack-column">
        ${renderNavigation(state, selectedLocation.id)}
      </div>

      ${renderLocationPanel(state, selectedLocation)}

      <div class="stack-column character-column">
        ${renderCharacterPanel(state)}
      </div>
    </div>
  `;
}
