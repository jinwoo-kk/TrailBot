const http = require('http');
const { getRandomTrail, listTrailIdeas } = require('../lib/trailLibrary');

const port = process.env.PORT || 4242;
const METADATA = {
  name: 'TrailPulse API',
  version: '0.1.0'
};

function writeJson(res, data, status = 200) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data, null, 2));
}

function handler(req, res) {
  if (req.url === '/api/metadata') {
    writeJson(res, METADATA);
    return;
  }

  if (req.url === '/api/trail') {
    writeJson(res, getRandomTrail());
    return;
  }

  if (req.url === '/api/trails') {
    writeJson(res, listTrailIdeas());
    return;
  }

  writeJson(res, { error: 'Not found' }, 404);
}

if (require.main === module) {
  const server = http.createServer(handler);
  server.listen(port, () => {
    console.log(`TrailPulse API listening on port ${port}`);
  });
}

module.exports = {
  handler,
  METADATA
};
