// Entry file for hosts that start one file at the repo root (e.g. Hostinger Web Apps).
// The server uses paths relative to the server/ folder (uploads, client build),
// so switch into it first, then load the real server.
const path = require('path');

process.chdir(path.join(__dirname, 'server'));
import('./server/src/index.js').catch((err) => {
  console.error(err);
  process.exit(1);
});
