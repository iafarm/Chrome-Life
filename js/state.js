import { STARTING_PRESET } from "./data/character.js";

/**
 * Creates the documented Day 1 placeholder state.
 *
 * Task 1 intentionally includes only the fields needed to render the initial
 * interface. Time advancement, travel, activities, NPCs, relationships,
 * adaptation, economy outcomes, and saving are later tasks.
 */
export function createInitialState() {
  return {
    day: 1,
    timeMinutes: 8 * 60,
    currentLocationId: "apartment",
    protagonist: {
      name: "Protagonist",
      presetId: STARTING_PRESET.id,
      level: 1,
      xp: 0,
      credits: 100,
      attributes: {
        fitness: 5,
        intelligence: 5,
        charisma: 5,
        confidence: 5,
      },
    },
  };
}
