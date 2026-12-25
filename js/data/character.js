/**
 * Static character display definitions for the foundation interface.
 * Progression outcomes and economy effects are intentionally deferred.
 */
export const ATTRIBUTE_DEFINITIONS = [
  { id: "fitness", label: "Fitness", max: 20 },
  { id: "intelligence", label: "Intelligence", max: 20 },
  { id: "charisma", label: "Charisma", max: 20 },
  { id: "confidence", label: "Confidence", max: 20 },
];

export const STARTING_PRESET = {
  id: "atlas",
  name: "Atlas",
  configuration: "Masculine",
  descriptor: "Athletic silhouette · Foundation placeholder",
  initials: "A",
};
