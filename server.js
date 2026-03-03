const { createBareServer } = require('@tomphttp/bare-server-node');
const http = require('http');

const bareServer = createBareServer('/bare/');

module.exports = async (req, res) => {
  if (bareServer.shouldRoute(req)) {
    bareServer.routeRequest(req, res);
  } else {
    res.writeHead(400);
    res.end('Bad request');
  }
};
