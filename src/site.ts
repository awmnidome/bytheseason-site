// One place for the settings that change at launch.
export const site = {
  name: 'By The Season',
  tagline: 'Cook, grow and wander with the seasons.',
  url: 'https://bytheseason.com',
  // Fill in when the app is on Google Play. Until then the site says "Coming soon".
  app: {
    // Exactly as the app is named on the phone and in its share menu.
    name: 'By the Season',
    packageId: 'com.bytheseason.recipes',
    // Set to `https://play.google.com/store/apps/details?id=com.bytheseason.recipes`
    // once the app is published on Google Play.
    playStoreUrl: '',
  },
  // Fill in the full profile links; empty ones are hidden.
  social: {
    instagram: '',
    facebook: '',
    pinterest: '',
  },
  contactEmail: '',
};

export const seasons = ['winter', 'spring', 'summer', 'fall'] as const;
export type Season = (typeof seasons)[number];

export const seasonInfo: Record<Season, { label: string; blurb: string }> = {
  winter: { label: 'Winter', blurb: 'Slow braises, citrus, and planning next year’s garden.' },
  spring: { label: 'Spring', blurb: 'First greens, seed starting, and getting back outside.' },
  summer: { label: 'Summer', blurb: 'Tomatoes, grilling, harvest gluts, and long days away.' },
  fall: { label: 'Fall', blurb: 'Squash, apples, putting the garden to bed, and cozy trips.' },
};

// The home page's welcome line for each season.
export const seasonHero: Record<Season, { kicker: string; line: string }> = {
  winter: { kicker: 'It’s winter', line: 'Slow food for short days, citrus at its peak, and next year’s garden on paper.' },
  spring: { kicker: 'It’s spring', line: 'First greens, seeds in the ground, and days long enough to get outside again.' },
  summer: { kicker: 'It’s summer', line: 'Tomatoes by the bowlful, dinner off the grill, and trips that make the most of long days.' },
  fall: { kicker: 'It’s fall', line: 'Squash and apples, putting the garden to bed, and cozy trips while the leaves turn.' },
};

export const pillarLabel = { cook: 'Cook', grow: 'Grow', wander: 'Wander' } as const;

// Northern-hemisphere seasons by month, matching the app's filters.
export function currentSeason(d = new Date()): Season {
  const m = d.getMonth();
  if (m === 11 || m <= 1) return 'winter';
  if (m <= 4) return 'spring';
  if (m <= 7) return 'summer';
  return 'fall';
}
