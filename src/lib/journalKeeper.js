const journals = [
  {
    date: '2022-04-05',
    description: 'Pegged a Misty Node idea to a weekend backpacking run.',
    cue: 'Research local transit tickets while waiting for coffee.'
  },
  {
    date: '2022-04-12',
    description: 'Mapped a long ridge with crypto art installations in mind.',
    cue: 'Sketch one pattern per trail entry so I stay playful.'
  }
];

function getLatestJournal() {
  return journals[journals.length - 1];
}

function listJournals() {
  return journals.map((entry) => ({
    date: entry.date,
    description: entry.description
  }));
}

module.exports = {
  getLatestJournal,
  listJournals
};
