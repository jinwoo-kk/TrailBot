const assert = require('assert');
const { getRandomTrail, listTrailIdeas } = require('../src/lib/trailLibrary');

function testList() {
  const ideas = listTrailIdeas();
  assert(Array.isArray(ideas), 'Idea list should be array');
  assert(ideas.length > 0, 'Should have at least one trail idea');
}

function testRandomTrail() {
  const trail = getRandomTrail();
  assert(trail && trail.name, 'Random trail should have a name');
}

function run() {
  testList();
  testRandomTrail();
  console.log('TrailPulse smoke tests passed');
}

run();
