const trailSeed = [
  {
    slug: 'cinder-coil',
    name: 'Cinder & Coil',
    region: 'Cascade Rim',
    mood: 'steamy tech camp',
    length: '6 miles',
    notes: 'Rusty railings, leftover bitcoin stickers, sunrise ping pong.
'
  },
  {
    slug: 'river-loom',
    name: 'Riverloom Hollow',
    region: 'Adirondack fringe',
    mood: 'low-key research hike',
    length: '9 km',
    notes: 'Moody river babble, soft moss, quick ledger scribbles.
'
  },
  {
    slug: 'aurora-sprint',
    name: 'Aurora Sprint',
    region: 'Northern portal',
    mood: 'crypto-iced sprint',
    length: '3.4 miles',
    notes: 'Short daytrip, Northern lights plus metaphorical courage.
'
  }
];

function randomChoice(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function getRandomTrail(overrides = {}) {
  const trail = randomChoice(trailSeed);
  return {
    ...trail,
    generatedAt: new Date().toISOString(),
    ...overrides
  };
}

function listTrailIdeas() {
  return trailSeed.map((trail) => ({
    slug: trail.slug,
    name: trail.name,
    mood: trail.mood
  }));
}

module.exports = {
  getRandomTrail,
  listTrailIdeas
};
