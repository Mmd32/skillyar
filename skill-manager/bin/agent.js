// Installs or removes the LaunchAgent that keeps the server running and starts it at login.
// node bin/agent.js install | uninstall
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const { DATA_DIR } = require('../lib/scan');

const LABEL = 'local.skill-manager';
const PLIST = path.join(os.homedir(), 'Library', 'LaunchAgents', `${LABEL}.plist`);
const uid = process.getuid();
const server = path.resolve(__dirname, '..', 'server.js');

function bootout() {
  try { execFileSync('launchctl', ['bootout', `gui/${uid}/${LABEL}`], { stdio: 'ignore' }); } catch { /* not loaded */ }
}

const cmd = process.argv[2];
if (cmd === 'install') {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const log = path.join(DATA_DIR, 'server.log');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>${LABEL}</string>
  <key>ProgramArguments</key>
  <array>
    <string>${process.execPath}</string>
    <string>${server}</string>
  </array>
  <key>RunAtLoad</key><true/>
  <key>KeepAlive</key><dict><key>SuccessfulExit</key><false/></dict>
  <key>StandardOutPath</key><string>${log}</string>
  <key>StandardErrorPath</key><string>${log}</string>
</dict>
</plist>
`;
  fs.mkdirSync(path.dirname(PLIST), { recursive: true });
  fs.writeFileSync(PLIST, xml);
  bootout();
  execFileSync('launchctl', ['bootstrap', `gui/${uid}`, PLIST]);
  console.log(`Installed ${PLIST}\nOpen http://localhost:4417`);
} else if (cmd === 'uninstall') {
  bootout();
  if (fs.existsSync(PLIST)) fs.unlinkSync(PLIST);
  console.log('Removed the LaunchAgent.');
} else {
  console.log('Usage: node bin/agent.js install | uninstall');
  process.exit(1);
}
