/**
 * Static location content for the Task 1 foundation interface.
 *
 * Schedules are displayed as documented labels only in this task. Schedule
 * evaluation, travel validation, and activity execution belong to later tasks.
 */
export const LOCATIONS = [
  {
    id: "apartment",
    name: "Apartment",
    shortLabel: "Home base",
    description:
      "The protagonist's apartment and the starting point for the first playable prototype.",
    scheduleLabel: "Every day · 08:00–02:00",
    placeholderActivities: [
      {
        id: "exercise",
        name: "Exercise",
        durationLabel: "60 min",
        detail: "Planned apartment activity.",
      },
      {
        id: "study",
        name: "Study",
        durationLabel: "60 min",
        detail: "Planned apartment activity.",
      },
      {
        id: "mirror-practice",
        name: "Mirror Practice",
        durationLabel: "30 min",
        detail: "Planned apartment activity.",
      },
      {
        id: "sleep",
        name: "Sleep / End Day",
        durationLabel: "Special",
        detail: "Planned end-of-day transition.",
      },
    ],
  },
  {
    id: "corporation",
    name: "Corporation",
    shortLabel: "Body-modification employer",
    description:
      "The body-modification corporation where the protagonist works during weekday hours.",
    scheduleLabel: "Mon–Fri · 09:00–17:00",
    placeholderActivities: [
      {
        id: "work-session",
        name: "Work Session",
        durationLabel: "60 min",
        detail: "Planned work activity.",
      },
      {
        id: "training-session",
        name: "Training Session",
        durationLabel: "120 min",
        detail: "Planned work activity.",
      },
    ],
  },
  {
    id: "clinic",
    name: "Body-Mod Clinic",
    shortLabel: "Preset services",
    description:
      "A clinic location reserved for later preset purchase, switching, and adaptation-care tasks.",
    scheduleLabel: "Mon–Sat · 10:00–20:00",
    placeholderActivities: [
      {
        id: "consultation",
        name: "Consultation",
        durationLabel: "30 min",
        detail: "Planned clinic activity.",
      },
      {
        id: "preset-services",
        name: "Preset Services",
        durationLabel: "Later task",
        detail: "Preset systems are intentionally not wired in Task 1.",
      },
    ],
  },
  {
    id: "nightclub",
    name: "Nightclub",
    shortLabel: "Nightlife",
    description:
      "The prototype's central nightlife location for later exploration and social gameplay.",
    scheduleLabel: "Every day · 20:00–02:00",
    placeholderActivities: [
      {
        id: "mingle",
        name: "Mingle",
        durationLabel: "30 min",
        detail: "Planned nightclub activity.",
      },
      {
        id: "dance-solo",
        name: "Dance Solo",
        durationLabel: "60 min",
        detail: "Planned nightclub activity.",
      },
      {
        id: "watch-dj-set",
        name: "Watch DJ Set",
        durationLabel: "60 min",
        detail: "Planned nightclub activity.",
      },
    ],
  },
];

export function getLocationById(locationId) {
  return LOCATIONS.find((location) => location.id === locationId) ?? LOCATIONS[0];
}
