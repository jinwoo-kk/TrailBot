const { getRandomTrail, listTrailIdeas } = require('./lib/trailLibrary');

function formatTrail(trail) {
  return `Trail${trail.name ? ` ${trail.name}` : ''} from ${trail.region} (${trail.length}) — ${trail.mood}`;
}

function runCLI(argv = process.argv.slice(2)) {
  const [command, ...rest] = argv;
  if (command === 'list') {
    const ideas = listTrailIdeas();
    console.log('TrailPulse ideas:');
    ideas.forEach((idea) => console.log(`- ${idea.name} (${idea.mood})`));
    return;
  }

  const seedOverrides = rest[0] ? { mood: rest[0] } : {};
  const trail = getRandomTrail(seedOverrides);
  console.log(formatTrail(trail));
  console.log(`Notes: ${trail.notes.trim()}`);
}

module.exports = {
  runCLI
};
